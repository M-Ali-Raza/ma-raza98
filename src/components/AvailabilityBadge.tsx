import Link from "next/link";
import { site } from "@/data/site";

export default function AvailabilityBadge() {
  return (
    <Link
      href="/#contact"
      className="hidden items-center gap-2 rounded-full border border-neutral-200 px-2.5 py-1 font-mono text-[11px] text-neutral-600 transition hover:border-neutral-400 md:inline-flex dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-600"
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/70 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      <span className="lg:hidden">Open to work</span>
      <span className="hidden lg:inline">{site.status}</span>
    </Link>
  );
}