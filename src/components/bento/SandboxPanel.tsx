"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "@/data/projects/data";

type Sandbox = NonNullable<Project["sandbox"]>;

export default function SandboxPanel({ sandbox }: { sandbox: Sandbox }) {
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const [ms, setMs] = useState<number | null>(null);

  async function run() {
    setPhase("loading");
    const start = performance.now();
    await new Promise((r) => setTimeout(r, 350 + Math.random() * 250));
    setMs(Math.round(performance.now() - start));
    setPhase("done");
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 font-mono text-xs text-neutral-500">Request</p>
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs dark:border-neutral-800 dark:bg-neutral-900/40">
          <p className="font-medium">{sandbox.title}</p>
          <pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-neutral-600 dark:text-neutral-400">
            {sandbox.request}
          </pre>
        </div>
      </div>

      <button
        onClick={run}
        disabled={phase === "loading"}
        className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition hover:opacity-80 disabled:opacity-50 dark:bg-white dark:text-black"
      >
        <Play size={14} aria-hidden />
        {phase === "loading" ? "Sending…" : "Send request"}
      </button>

      <div>
        <div className="mb-2 flex items-center justify-between font-mono text-xs text-neutral-500">
          <span>Response</span>
          {phase === "done" && <span>200 OK · {ms} ms · simulated</span>}
        </div>
        <pre className="min-h-32 overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs dark:border-neutral-800 dark:bg-neutral-900/40">
          {phase === "done"
            ? JSON.stringify(sandbox.response, null, 2)
            : phase === "loading"
              ? "…"
              : "Press “Send request” to see a sample response."}
        </pre>
      </div>
    </div>
  );
}