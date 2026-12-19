import Link from "next/link";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="py-24">
      <p className="text-sm text-neutral-500">{site.role}</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
        Hi, I&apos;m {site.name}.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
        {site.tagline}
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/#projects"
          className="rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-80 dark:bg-white dark:text-black"
        >
          View projects
        </Link>
        <Link
          href="/#contact"
          className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
        >
          Contact me
        </Link>
      </div>
    </section>
  );
}