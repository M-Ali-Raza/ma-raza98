import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import AvailabilityBadge from "./AvailabilityBadge";
import CommandPalette from "./CommandPalette";
import { site } from "@/data/site";
import { projects } from "@/data/projects/data";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/70 bg-white/80 backdrop-blur dark:border-neutral-800/70 dark:bg-neutral-950/80">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold tracking-tight">
            Ali Raza
          </Link>
          <AvailabilityBadge />
        </div>
        <div className="flex items-center gap-5 text-sm">
          <div className="hidden items-center gap-5 sm:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-neutral-600 transition hover:text-black dark:text-neutral-400 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          </div>
          <CommandPalette
            email={site.email}
            resume={site.resume}
            github={site.links.github}
            linkedin={site.links.linkedin}
            projects={projects.map(({ slug, title }) => ({ slug, title }))}
          />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
