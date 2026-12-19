import { projects } from "../data/projects/data";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import BentoGrid from "@/components/bento/BentoGrid";
import TelemetryCard from "@/components/TelemetryCard";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6">
      <Reveal>
        <Hero />
      </Reveal>
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <section id="projects" className="scroll-mt-20 py-16">
          <h2 className="mb-8 text-2xl font-semibold">Projects</h2>
          <BentoGrid projects={projects} />
        </section>
      </Reveal>
      <Reveal>
        <section className="py-8">
          <TelemetryCard />
        </section>
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
    </main>
  );
}
