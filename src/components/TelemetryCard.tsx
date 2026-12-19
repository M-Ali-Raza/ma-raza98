"use client";

import { useCallback, useEffect, useState } from "react";
import { Activity, RefreshCw } from "lucide-react";

type Health = { status: string; region: string; node: string };

const MAX_SAMPLES = 12;

async function measure(): Promise<{ ms: number; data: Health } | null> {
  try {
    const start = performance.now();
    const res = await fetch("/api/health", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as Health;
    return { ms: Math.round(performance.now() - start), data };
  } catch {
    return null;
  }
}

export default function TelemetryCard() {
  const [samples, setSamples] = useState<number[]>([]);
  const [info, setInfo] = useState<Health | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const record = useCallback((r: { ms: number; data: Health } | null) => {
    if (r) {
      setSamples((s) => [...s, r.ms].slice(-MAX_SAMPLES));
      setInfo(r.data);
      setError(false);
    } else {
      setError(true);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    void measure().then((r) => {
      if (active) record(r);
    });
    return () => {
      active = false;
    };
  }, [record]);

  const last = samples.length ? samples[samples.length - 1] : null;
  const sorted = [...samples].sort((a, b) => a - b);
  const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : null;
  const max = Math.max(...samples, 1);

  return (
    <div className="rounded-2xl border border-neutral-200 p-5 dark:border-neutral-800 dark:bg-neutral-900/40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
          <Activity size={14} aria-hidden />
          Live edge telemetry
        </div>
        <span className="flex items-center gap-2 font-mono text-[11px] text-neutral-500">
          <span
            className={`size-2 rounded-full ${
              error
                ? "bg-red-500"
                : last !== null
                  ? "bg-emerald-500"
                  : "bg-neutral-400"
            }`}
          />
          {error ? "unreachable" : (info?.status ?? "…")}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-4xl font-semibold tracking-tight">
            {last !== null ? last : "--"}
            <span className="ml-1 text-base font-normal text-neutral-500">
              ms
            </span>
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Round trip from your browser to{" "}
            <span className="font-mono">/api/health</span>
          </p>
        </div>

        <div className="flex h-12 items-end gap-1" aria-hidden>
          {samples.map((v, i) => (
            <div
              key={i}
              style={{ height: `${Math.max(12, (v / max) * 100)}%` }}
              className={`w-2 rounded-sm ${
                i === samples.length - 1
                  ? "bg-emerald-500"
                  : "bg-neutral-300 dark:bg-neutral-700"
              }`}
            />
          ))}
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-neutral-200 pt-4 dark:border-neutral-800">
        <Stat label="Median" value={median !== null ? `${median} ms` : "--"} />
        <Stat label="Region" value={info?.region ?? "--"} />
        <Stat label="Runtime" value={info?.node ?? "--"} />
      </dl>

      <button
        onClick={() => {
          setLoading(true);
          void measure().then(record);
        }}
        disabled={loading}
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-neutral-300 px-3.5 py-1.5 text-sm transition hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-700 dark:hover:bg-neutral-900"
      >
        <RefreshCw
          size={13}
          aria-hidden
          className={loading ? "animate-spin motion-reduce:animate-none" : ""}
        />
        Ping again
      </button>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-neutral-500">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm font-medium">{value}</dd>
    </div>
  );
}
