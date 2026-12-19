"use client";

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderOpen,
  Mail,
  Search,
  SunMoon,
  Wrench,
  User,
} from "lucide-react";
import { isDark, setTheme } from "@/lib/theme";

const RESUME_FILENAME = "Muhammad-Ali-Raza-Resume.pdf";

type Props = {
  email: string;
  resume: string;
  github: string;
  linkedin: string;
  projects: { slug: string; title: string }[];
};

const noop = () => () => {};

const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-neutral-700 data-[selected=true]:bg-neutral-100 data-[selected=true]:text-black dark:text-neutral-300 dark:data-[selected=true]:bg-neutral-800 dark:data-[selected=true]:text-white";

const groupClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-neutral-500";

export default function CommandPalette({
  email,
  resume,
  github,
  linkedin,
  projects,
}: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const isMac = useSyncExternalStore(
    noop,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false,
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const run = useCallback((fn: () => void | Promise<void>) => {
    setOpen(false);
    void fn();
  }, []);

  const go = (href: string) => run(() => router.push(href));

  const openExternal = (url: string) =>
    run(() => {
      window.open(url, "_blank", "noopener,noreferrer");
    });

  const copyEmail = () =>
    run(async () => {
      try {
        await navigator.clipboard.writeText(email);
        setToast("Email copied to clipboard");
      } catch {
        setToast(`Copy failed. My email: ${email}`);
      }
    });

  const downloadResume = () =>
    run(() => {
      const a = document.createElement("a");
      a.href = resume;
      a.download = RESUME_FILENAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setToast("Downloading resume…");
    });

  const toggleTheme = () => run(() => setTheme(!isDark()));

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
        className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-neutral-600 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-900"
      >
        <Search size={14} aria-hidden />
        <kbd className="hidden font-mono text-xs sm:inline">
          {isMac ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Command menu"
        loop
        overlayClassName="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm"
        contentClassName="fixed left-1/2 top-[15%] z-[70] w-[92vw] max-w-lg -translate-x-1/2"
        className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
      >
        <Command.Input
          placeholder="Type a command or search…"
          className="w-full border-b border-neutral-200 bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-neutral-500 dark:border-neutral-800"
        />
        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-neutral-500">
            No results.
          </Command.Empty>

          <Command.Group heading="Navigate" className={groupClass}>
            <Row
              icon={<User size={16} />}
              onSelect={() => go("/#about")}
              keywords={["bio", "me"]}
            >
              Jump to about
            </Row>
            <Row
              icon={<FolderOpen size={16} />}
              onSelect={() => go("/#projects")}
              keywords={["work", "bento"]}
            >
              Jump to projects
            </Row>
            <Row
              icon={<Wrench size={16} />}
              onSelect={() => go("/#skills")}
              keywords={["stack", "tech"]}
            >
              Jump to skills
            </Row>
            <Row
              icon={<Mail size={16} />}
              onSelect={() => go("/#contact")}
              keywords={["hire", "freelance"]}
            >
              Jump to contact
            </Row>
          </Command.Group>

          <Command.Group heading="Actions" className={groupClass}>
            <Row
              icon={<Copy size={16} />}
              onSelect={copyEmail}
              keywords={["mail", "address"]}
            >
              Copy email
            </Row>
            <Row
              icon={<Download size={16} />}
              onSelect={downloadResume}
              keywords={["cv", "pdf"]}
            >
              Download resume
            </Row>
            <Row
              icon={<ExternalLink size={16} />}
              onSelect={() => openExternal(github)}
              keywords={["code", "repo"]}
            >
              Open GitHub
            </Row>
            <Row
              icon={<ExternalLink size={16} />}
              onSelect={() => openExternal(linkedin)}
              keywords={["profile"]}
            >
              Open LinkedIn
            </Row>
            <Row
              icon={<SunMoon size={16} />}
              onSelect={toggleTheme}
              keywords={["dark", "light", "mode"]}
            >
              Toggle theme
            </Row>
          </Command.Group>

          <Command.Group heading="Projects" className={groupClass}>
            {projects.map((p) => (
              <Row
                key={p.slug}
                icon={<FolderOpen size={16} />}
                onSelect={() => go(`/projects/${p.slug}`)}
                keywords={["project", p.title]}
              >
                {p.title}
              </Row>
            ))}
          </Command.Group>
        </Command.List>

        <div className="flex items-center justify-end gap-4 border-t border-neutral-200 px-4 py-2 font-mono text-[11px] text-neutral-500 dark:border-neutral-800">
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </Command.Dialog>

      {mounted &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed bottom-6 left-1/2 z-[80] -translate-x-1/2"
          >
            {toast && (
              <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
                <Check size={14} className="text-emerald-500" aria-hidden />
                {toast}
              </div>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}

function Row({
  icon,
  children,
  onSelect,
  keywords,
}: {
  icon: ReactNode;
  children: ReactNode;
  onSelect: () => void;
  keywords?: string[];
}) {
  return (
    <Command.Item onSelect={onSelect} keywords={keywords} className={itemClass}>
      <span className="text-neutral-500" aria-hidden>
        {icon}
      </span>
      {children}
    </Command.Item>
  );
}
