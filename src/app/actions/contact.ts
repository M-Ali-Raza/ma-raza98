"use server";

import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

const SCOPES = ["landing-page", "web-app", "saas-mvp", "integration", "not-sure"];
const TIMELINES = ["asap", "1-month", "1-3-months", "flexible"];
// 3 inquiries per IP per hour. Skipped if Upstash isn't configured (e.g. local dev).
const limiter =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(3, "1 h"),
        prefix: "portfolio:contact",
      })
    : null;

export async function sendInquiry(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field
  if (formData.get("website")) return { status: "success", message: "Thanks!" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const scopeRaw = String(formData.get("scope") ?? "");
  const timelineRaw = String(formData.get("timeline") ?? "");
  const scope = SCOPES.includes(scopeRaw) ? scopeRaw : "not-sure";
  const timeline = TIMELINES.includes(timelineRaw) ? timelineRaw : "flexible";

  const fieldErrors: NonNullable<ContactState["fieldErrors"]> = {};
  if (name.length < 2 || name.length > 80) fieldErrors.name = "Enter your name (2-80 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120)
    fieldErrors.email = "Enter a valid email address.";
  if (message.length < 10 || message.length > 2000)
    fieldErrors.message = "Message should be 10-2000 characters.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }

  if (limiter) {
  try {
    const h = await headers();
    const ip =
      h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      h.get("x-real-ip") ||
      "unknown";
    const { success } = await limiter.limit(ip);
    if (!success) {
      return {
        status: "error",
        message: "Too many messages from this connection. Please try again later or email me directly.",
      };
    }
  } catch {
    // If Redis is down, let the message through rather than blocking real people
  }
}

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact:dev]", { name, email, scope, timeline, message });
      return { status: "success", message: "Dev mode: logged to the server console." };
    }
    return { status: "error", message: "Contact form is not configured yet." };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `New inquiry from ${name.replace(/[\r\n]+/g, " ")} (${scope})`,
        text: `Name: ${name}\nEmail: ${email}\nScope: ${scope}\nTimeline: ${timeline}\n\n${message}`,
      }),
    });

    if (!res.ok) return { status: "error", message: "Couldn't send right now. Please email me directly." };
    return { status: "success", message: "Thanks! I'll get back to you soon." };
  } catch {
    return { status: "error", message: "Network error. Please try again." };
  }
}