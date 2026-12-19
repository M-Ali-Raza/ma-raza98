import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects/data";

type Project = typeof projects[number];

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="relative aspect-video">
        <Image src={project.image} alt={project.title} fill className="object-cover" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{project.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs dark:bg-neutral-800">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}