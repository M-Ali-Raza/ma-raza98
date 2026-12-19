"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/projects/data";
import ArchitectureDiagram from "./ArchitectureDiagram";
import SandboxPanel from "./SandboxPanel";
import StatusBadge from "./StatusBadge";

type TabId = "overview" | "architecture" | "sandbox";

const subscribe = () => () => {};

export default function ProjectDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && <DrawerPanel key={project.slug} project={project} onClose={onClose} />}
    </AnimatePresence>,
    document.body
  );
}

function DrawerPanel({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [tab, setTab] = useState<TabId>("overview");

  const tabs: { id: TabId; label: string }[] = [
    { id: "overview", label: "Overview & Trade-offs" },
    ...(project.architecture ? [{ id: "architecture" as const, label: "Architecture" }] : []),
    ...(project.sandbox ? [{ id: "sandbox" as const, label: "Live Sandbox" }] : []),
  ];

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("[cmdk-dialog]")) onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 38 }}
      >
        {/* Header */}
        <div className="shrink-0 border-b border-neutral-200 p-6 dark:border-neutral-800">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 id="drawer-title" className="text-2xl font-bold tracking-tight">
                  {project.title}
                </h2>
                <StatusBadge status={project.status} />
              </div>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                {project.outcome}
              </p>
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close"
              className="rounded-full border border-neutral-200 p-2 transition hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
            >
              <X size={16} />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            {project.links.live && (
              <ExtLink href={project.links.live} primary>
                Live site
              </ExtLink>
            )}
            {project.links.repo && <ExtLink href={project.links.repo}>GitHub</ExtLink>}
            <Link
              href={`/projects/${project.slug}`}
              className="rounded-full border border-neutral-300 px-3.5 py-1.5 transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
            >
              Full case study
            </Link>
          </div>

          {project.impact && project.impact.length > 0 && (
            <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/40">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                TL;DR Impact
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {project.impact.map((m) => (
                  <div key={m.label}>
                    <dt className="text-xs text-neutral-500">{m.label}</dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Project details"
          className="flex shrink-0 gap-1 overflow-x-auto border-b border-neutral-200 px-4 dark:border-neutral-800"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`-mb-px whitespace-nowrap border-b-2 px-3 py-3 text-sm transition ${
                tab === t.id
                  ? "border-black font-medium dark:border-white"
                  : "border-transparent text-neutral-500 hover:text-black dark:hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          className="flex-1 overflow-y-auto p-6"
        >
          {tab === "overview" && <Overview project={project} />}
          {tab === "architecture" && project.architecture && (
            <ArchitectureDiagram
              nodes={project.architecture.nodes}
              edges={project.architecture.edges}
            />
          )}
          {tab === "sandbox" && project.sandbox && <SandboxPanel sandbox={project.sandbox} />}
        </div>
      </motion.aside>
    </motion.div>
  );
}

function Overview({ project }: { project: Project }) {
  const hasStory = project.problem || project.solution || project.tradeoffs?.length;

  return (
    <div className="space-y-6">
      {hasStory ? (
        <>
          {project.problem && <Block title="Problem">{project.problem}</Block>}
          {project.solution && <Block title="Solution">{project.solution}</Block>}
          {project.tradeoffs && project.tradeoffs.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold">Key decisions & trade-offs</h3>
              <ul className="space-y-3">
                {project.tradeoffs.map((t) => (
                  <li
                    key={t.decision}
                    className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800"
                  >
                    <p className="text-sm font-medium">{t.decision}</p>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                      {t.why}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      ) : (
        <Block title="About">{project.description}</Block>
      )}

      <div>
        <h3 className="mb-3 text-sm font-semibold">Tech stack</h3>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li
              key={s}
              className="rounded-full bg-neutral-100 px-2.5 py-1 font-mono text-xs dark:bg-neutral-800"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold">{title}</h3>
      <p className="whitespace-pre-line text-sm text-neutral-600 dark:text-neutral-400">
        {children}
      </p>
    </div>
  );
}

function ExtLink({
  href,
  children,
  primary,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
        primary
          ? "bg-black font-medium text-white hover:opacity-80 dark:bg-white dark:text-black"
          : "border border-neutral-300 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
      }`}
    >
      {children}
      <ExternalLink size={12} aria-hidden />
    </a>
  );
}