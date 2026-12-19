import { site } from "@/data/site";

const facts = [
  { label: "Based in", value: site.location },
  { label: "Building", value: "Fylzap" },
  { label: "Focus", value: "Next.js, TypeScript, Node.js" },
  { label: "Open to", value: "Full-time roles & select freelance projects" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-16">
      <h2 className="mb-8 text-2xl font-semibold">About</h2>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-4 text-neutral-600 md:col-span-2 dark:text-neutral-400">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <dl className="h-fit rounded-2xl border border-neutral-200 p-5 dark:border-neutral-800 dark:bg-neutral-900/40">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={i > 0 ? "mt-4 border-t border-neutral-200 pt-4 dark:border-neutral-800" : ""}
            >
              <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                {f.label}
              </dt>
              <dd className="mt-1 text-sm font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}