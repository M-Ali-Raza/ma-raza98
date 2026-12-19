import { skills } from "@/data/site";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <h2 className="mb-8 text-2xl font-semibold">Skills</h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {skills.map((g) => (
          <div
            key={g.group}
            className="rounded-2xl border border-neutral-200 p-5 dark:border-neutral-800"
          >
            <h3 className="font-medium">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs dark:bg-neutral-800"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}