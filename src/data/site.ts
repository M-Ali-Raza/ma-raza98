export const site = {
  name: "Muhammad Ali Raza",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  role: "Full-stack developer",
  tagline:
    "I build and ship web products end to end, from UI to infrastructure.",
    location: "Pakistan",
about: [
  "I'm a full-stack developer based in Pakistan. I like owning a product end to end: the interface, the API, the data model, and the infrastructure it runs on.",
  "Right now I'm building Fylzap, a document conversion platform that turns PDFs and documents into AI-ready Knowledge Packs. It's a solo build covering a Next.js frontend, a BullMQ worker on Fly.io, subscription billing and an npm CLI, which has pushed me into queues, billing and the unglamorous reliability work.",
  "I'm open to full-time roles and select freelance projects. If you're hiring or have something to build, the contact section below is the fastest way to reach me.",
],
    targetRole:
  "Full-stack engineer focused on Next.js, TypeScript and Node.js. I build and ship products from UI to infrastructure.",
  status: "Open to full-time roles & select freelance projects",
  resume: "/resume.pdf",
  email: "29aliraza1998@gmail.com",
  links: {
    github: "https://github.com/M-Ali-Raza",
    linkedin: "https://www.linkedin.com/in/muhammad-ali-raza-064174221/",
  },
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  { group: "Backend", items: ["Node.js", "MongoDB", "Redis", "BullMQ"] },
  { group: "Infrastructure", items: ["Vercel", "Fly.io", "Git & GitHub"] },
];
