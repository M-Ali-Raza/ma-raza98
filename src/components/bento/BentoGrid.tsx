"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects/data";
import ProjectDrawer from "./ProjectDrawer";
import StatusBadge from "./StatusBadge";

const sizeClass = {
  lg: "sm:col-span-2 lg:row-span-2",
  md: "sm:col-span-2",
  sm: "",
} as const;

export default function BentoGrid({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const close = useCallback(() => setActiveSlug(null), []);
  const active = projects.find((p) => p.slug === activeSlug) ?? null;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[minmax(180px,auto)] lg:grid-cols-4">
        {projects.map((p) => {
          const hasDemo = Boolean(p.architecture || p.sandbox);
          const large = p.size === "lg";
          return (
            <button
              key={p.slug}
              onClick={() => setActiveSlug(p.slug)}
              className={`group flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 text-left transition hover:border-neutral-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900/40 dark:hover:border-neutral-600 ${
                sizeClass[p.size ?? "sm"]
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <StatusBadge status={p.status} />
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="text-neutral-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black dark:group-hover:text-white"
                  />
                </div>
                <h3 className={`mt-4 font-semibold tracking-tight ${large ? "text-2xl" : "text-lg"}`}>
                  {p.title}
                </h3>
                <p
                  className={`mt-1.5 text-neutral-600 dark:text-neutral-400 ${
                    large ? "text-base" : "text-sm"
                  }`}
                >
                  {p.outcome}
                </p>
              </div>

              <div className="mt-5">
                <ul className="flex flex-wrap gap-1.5">
                  {p.stack.slice(0, large ? 6 : 4).map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-neutral-200 px-1.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
                    >
                      {s}
                    </li>
                  ))}
                  {p.stack.length > (large ? 6 : 4) && (
                    <li className="px-1 py-0.5 font-mono text-[11px] text-neutral-500">
                      +{p.stack.length - (large ? 6 : 4)}
                    </li>
                  )}
                </ul>
                <p className="mt-4 text-sm font-medium">
                  {hasDemo ? "Inspect Architecture & Demo" : "View details"}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <ProjectDrawer project={active} onClose={close} />
    </>
  );
}