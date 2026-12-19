import { notFound } from "next/navigation";
import { projects } from "@/data/projects/data";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-3xl px-6 py-24">
          <div className="h-10 w-2/3 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        </main>
      }
    >
      <ProjectDetails params={params} />
    </Suspense>
  );
}

async function ProjectDetails({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/#projects"
        className="text-sm text-neutral-500 transition hover:text-black dark:hover:text-white"
      >
        ← Back to projects
      </Link>

      <h1 className="mt-6 text-4xl font-bold tracking-tight">{project.title}</h1>
      <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">
        {project.summary}
      </p>

      <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-black px-5 py-2.5 font-medium text-white transition hover:opacity-80 dark:bg-white dark:text-black"
          >
            Live demo
          </a>
        )}
        {project.links.repo && (
          <a
            href={project.links.repo}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-neutral-300 px-5 py-2.5 transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
          >
            Source code
          </a>
        )}
      </div>

      <h2 className="mt-12 text-xl font-semibold">About</h2>
      <p className="mt-3 whitespace-pre-line text-neutral-600 dark:text-neutral-400">
        {project.description}
      </p>

      <h2 className="mt-12 text-xl font-semibold">Tech stack</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <li
            key={s}
            className="rounded-full bg-neutral-100 px-3 py-1 text-sm dark:bg-neutral-800"
          >
            {s}
          </li>
        ))}
      </ul>
    </main>
  );
}