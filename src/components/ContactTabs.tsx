"use client";

import { useActionState, useState } from "react";
import { Check, Copy, Download, Loader2, Send } from "lucide-react";
import { sendInquiry, type ContactState } from "@/app/actions/contact";

type Props = { email: string; resume: string; targetRole: string };

type FormState = ContactState & {
  values?: { name: string; email: string; message: string };
};

const initial: FormState = { status: "idle" };

async function submit(prev: FormState, fd: FormData): Promise<FormState> {
  const res = await sendInquiry(prev, fd);
  return {
    ...res,
    values: {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    },
  };
}

const SCOPES: [string, string][] = [
  ["landing-page", "Landing page"],
  ["web-app", "Web app"],
  ["saas-mvp", "SaaS / MVP"],
  ["integration", "API / integration"],
  ["not-sure", "Not sure yet"],
];

const TIMELINES: [string, string][] = [
  ["asap", "ASAP"],
  ["1-month", "~1 month"],
  ["1-3-months", "1–3 months"],
  ["flexible", "Flexible"],
];

const TABS = [
  { id: "hiring", label: "For hiring teams" },
  { id: "freelance", label: "For freelance clients" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const primaryBtn =
  "inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 font-medium text-white transition hover:opacity-80 disabled:opacity-50 dark:bg-white dark:text-black";
const outlineBtn =
  "inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900";

export default function ContactTabs({ email, resume, targetRole }: Props) {
  const [tab, setTab] = useState<TabId>("hiring");

  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <div
        role="tablist"
        aria-label="Contact options"
        className="flex border-b border-neutral-200 dark:border-neutral-800"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`contact-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`contact-panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`-mb-px flex-1 border-b-2 px-4 py-3.5 text-sm transition sm:flex-none sm:px-6 ${
              tab === t.id
                ? "border-black font-medium dark:border-white"
                : "border-transparent text-neutral-500 hover:text-black dark:hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`contact-panel-${tab}`}
        aria-labelledby={`contact-tab-${tab}`}
        className="p-6"
      >
        {tab === "hiring" ? (
          <Hiring email={email} resume={resume} targetRole={targetRole} />
        ) : (
          <Freelance />
        )}
      </div>
    </div>
  );
}

function Hiring({ email, resume, targetRole }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
        Target role
      </p>
      <p className="mt-2 max-w-xl text-sm text-neutral-600 dark:text-neutral-400">
        {targetRole}
      </p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <a href={resume} download className={primaryBtn}>
          <Download size={14} aria-hidden />
          Download resume (PDF)
        </a>
        <button onClick={copy} className={outlineBtn}>
          {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : email}</span>
        </button>
      </div>
    </div>
  );
}

function Freelance() {
  const [formKey, setFormKey] = useState(0);
  return <InquiryForm key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}

function InquiryForm({ onReset }: { onReset: () => void }) {
  const [state, action, pending] = useActionState(submit, initial);
  const [scope, setScope] = useState("web-app");
  const [timeline, setTimeline] = useState("1-3-months");
  const errs = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-3">
        <div className="flex items-center gap-2 font-medium">
          <Check size={18} className="text-emerald-500" aria-hidden />
          Message sent
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">{state.message}</p>
        <button onClick={onReset} className="text-sm underline underline-offset-4">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6">
      <Pills legend="Project scope" options={SCOPES} value={scope} onChange={setScope} />
      <Pills legend="Timeline" options={TIMELINES} value={timeline} onChange={setTimeline} />
      <input type="hidden" name="scope" value={scope} />
      <input type="hidden" name="timeline" value={timeline} />

      {/* Honeypot: hidden from real users, bots tend to fill it */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] size-0 opacity-0"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" error={errs.name} defaultValue={state.values?.name} autoComplete="name" />
        <Field label="Email" name="email" type="email" error={errs.email} defaultValue={state.values?.email} autoComplete="email" />
      </div>

      <Field
        label="What do you need built?"
        name="message"
        error={errs.message}
        defaultValue={state.values?.message}
        multiline
      />

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className={`${primaryBtn} text-sm`}>
        {pending ? (
          <Loader2 size={14} aria-hidden className="animate-spin motion-reduce:animate-none" />
        ) : (
          <Send size={14} aria-hidden />
        )}
        {pending ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}

function Pills({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: [string, string][];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium">{legend}</p>
      <div role="radiogroup" aria-label={legend} className="flex flex-wrap gap-2">
        {options.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={value === id}
            onClick={() => onChange(id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
              value === id
                ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                : "border-neutral-300 text-neutral-600 hover:border-neutral-500 dark:border-neutral-700 dark:text-neutral-400"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  error,
  defaultValue,
  type = "text",
  multiline,
  autoComplete,
}: {
  label: string;
  name: string;
  error?: string;
  defaultValue?: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
}) {
  const cls = `w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none transition ${
    error
      ? "border-red-500"
      : "border-neutral-300 focus:border-black dark:border-neutral-700 dark:focus:border-white"
  }`;
  const common = {
    id: `f-${name}`,
    name,
    defaultValue,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `f-${name}-err` : undefined,
    className: cls,
  };

  return (
    <div>
      <label htmlFor={`f-${name}`} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea rows={4} {...common} />
      ) : (
        <input type={type} autoComplete={autoComplete} {...common} />
      )}
      {error && (
        <p id={`f-${name}-err`} className="mt-1 text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}