import { site } from "@/data/site";
import ContactTabs from "./ContactTabs";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16">
      <h2 className="mb-3 text-2xl font-semibold">Get in touch</h2>
      <p className="mb-6 max-w-xl text-neutral-600 dark:text-neutral-400">
  Hiring for a full-time role, or need something built? Pick the track that fits.
</p>
<ContactTabs
  email={site.email}
  resume={site.resume}
  targetRole={site.targetRole}
/>
    </section>
  );
}