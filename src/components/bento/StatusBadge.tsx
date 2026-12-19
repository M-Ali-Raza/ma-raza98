import type { Project } from "@/data/projects/data";

const styles = {
  production:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  demo: "border-neutral-300 bg-neutral-100 text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400",
  prototype:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
} as const;

export default function StatusBadge({ status }: { status?: Project["status"] }) {
  if (!status) return null;
  return (
    <span
      className={`rounded-full border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide ${styles[status]}`}
    >
      {status}
    </span>
  );
}