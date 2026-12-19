export type Layer = "client" | "api" | "data" | "cache" | "worker" | "external";

export type ArchNode = {
  id: string;
  label: string;
  layer: Layer;
  note: string;
  x: number; // position inside a 640 x 260 viewBox
  y: number;
};

export type ArchEdge = { from: string; to: string; label?: string };

export type Project = {
  // existing fields (unchanged)
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  featured?: boolean;
  links: { live?: string; repo?: string };
  image: string;

  // new fields
  outcome: string; // the one-line result shown on the bento card
  size?: "lg" | "md" | "sm"; // bento layout hint
  status?: "production" | "demo" | "prototype";
  impact?: { label: string; value: string }[];
  problem?: string;
  solution?: string;
  tradeoffs?: { decision: string; why: string }[];
  architecture?: { nodes: ArchNode[]; edges: ArchEdge[] };
  sandbox?: { title: string; request: string; response: unknown };
};

export const projects: Project[] = [
  {
    slug: "fylzap",
    title: "Fylzap",
    summary:
      "Document conversion platform that generates AI-ready Knowledge Packs for LLMs and RAG.",
    description:
      "Fylzap converts PDFs and documents into Knowledge Packs: structured Markdown, a table of contents, chunks and extracted images, packaged for LLMs, Cursor and RAG pipelines. I designed and built it solo, from the UI to the queue worker and billing.",
    outcome:
      "Turns messy documents into structured, AI-ready Knowledge Packs for LLM and RAG workflows.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Redis", "BullMQ", "Tailwind"],
    featured: true,
    size: "lg",
    status: "production",
    links: { live: "https://fylzap.com" },
    image: "/projects/fylzap.png",
    // TODO: replace with real numbers (conversion time, files processed, etc.)
    impact: [
      { label: "Plans", value: "Free / Pro / Enterprise" },
      { label: "Interfaces", value: "Web app + npm CLI" },
      { label: "Progress", value: "Live via SSE" },
      // TODO: add one real number from your admin panel (conversions run, formats supported)
    ],
    problem:
      "Developers feeding documents to ChatGPT, Claude, Cursor or a RAG pipeline get flat text with broken tables, lost images and no structure. Cleaning that by hand doesn't scale.",
    solution:
      "Fylzap parses the document, detects real chapters, optionally cleans it with an LLM, and returns a Knowledge Pack: Markdown with proper headings, a table of contents, chunks and extracted images. It ships as a web app and an npm CLI, with live job progress and Paddle subscriptions behind it.",
    tradeoffs: [
      {
        decision:
          "Image extraction runs on a Fly.io worker, not Vercel serverless",
        why: "PDF image extraction needs poppler-utils, which can be installed in the worker's Docker image but not in a serverless runtime.",
      },
      {
        decision: "Job-scoped temp directories",
        why: "A shared image directory made concurrent jobs overwrite each other's files. Isolating each job fixed the race.",
      },
      {
        decision: "AI Clean checks that structure survives",
        why: "An LLM cleanup pass can replace tables, equations or code with a summary. The pipeline checks those structures are preserved, so cleanup never silently destroys technical content.",
      },
      {
        decision: "Originals are never stored; outputs expire after 24 hours",
        why: "Documents can be sensitive. Not keeping inputs reduces risk, and short-lived outputs still allow re-download.",
      },
      {
        decision: "Tiered parsing: lighter path for free, LlamaParse for paid",
        why: "Keeps free usage cheap while reserving higher-fidelity parsing and AI features for paying plans.",
      },
    ],
    // Adjust the edges if any of these calls actually happen outside the worker.
    architecture: {
      nodes: [
        {
          id: "client",
          label: "Next.js UI",
          layer: "client",
          x: 20,
          y: 108,
          note: "App Router frontend on Vercel. Handles uploads and shows live job progress over SSE.",
        },
        {
          id: "api",
          label: "API routes",
          layer: "api",
          x: 180,
          y: 108,
          note: "Authenticates users, enforces plan limits, handles Paddle webhooks and enqueues conversion jobs.",
        },
        {
          id: "redis",
          label: "Redis (Upstash)",
          layer: "cache",
          x: 340,
          y: 24,
          note: "Backs the BullMQ queue between the web app and the worker.",
        },
        {
          id: "worker",
          label: "Fly.io worker",
          layer: "worker",
          x: 340,
          y: 192,
          note: "Runs BullMQ jobs: PDF image extraction (poppler-utils), parsing, chapter detection and packaging.",
        },
        {
          id: "mongo",
          label: "MongoDB Atlas",
          layer: "data",
          x: 500,
          y: 24,
          note: "Stores users, subscriptions, job records and generated files (GridFS).",
        },
        {
          id: "ai",
          label: "Parse + AI APIs",
          layer: "external",
          x: 500,
          y: 192,
          note: "LlamaParse for parsing, OCR.space for image OCR, and the Anthropic API for AI Clean (Haiku on Pro, Sonnet on Enterprise).",
        },
      ],
      edges: [
        { from: "client", to: "api", label: "upload" },
        { from: "api", to: "redis", label: "enqueue" },
        { from: "redis", to: "worker", label: "job" },
        { from: "worker", to: "ai", label: "parse / clean" },
        { from: "worker", to: "mongo", label: "result" },
      ],
    },
    // Illustrative sample of the output structure, not a live API response.
    sandbox: {
      title: "Knowledge Pack output (illustrative)",
      request: "Input: report.pdf  →  Output: knowledge-pack.zip",
      response: {
        status: "complete",
        files: {
          "document.md": "Clean Markdown with real ## headings",
          "toc.json": "Detected chapters",
          "chunks.json": "Chunks ready for embedding",
          "images/": "Figures extracted from the PDF",
          metadata: "Processing status and warnings",
        },
      },
    },
  },
  {
    slug: "clipstream",
    title: "ClipStream",
    summary:
      "A React video-site clone built to practice UI architecture and state management.",
    description: "TODO",
    outcome: "Responsive video browsing UI built with React.",
    stack: ["React", "JavaScript", "CSS"],
    size: "md",
    status: "demo",
    links: {},
    image: "/projects/clipstream.png",
  },
  {
    slug: "a-chat",
    title: "A-Chat",
    summary: "Realtime chat app that delivers messages instantly between connected users using Socket.IO.",
    outcome: "Instant message delivery between connected users over WebSockets.",
    stack: ["JavaScript", "Node.js", "Socket.IO", "HTML", "CSS"],
    description:
      "A realtime chat application. Each browser keeps a persistent Socket.IO connection to a Node server, and messages are broadcast to connected users without page reloads.",
    tradeoffs: [
      {
        decision: "Socket.IO instead of raw WebSockets",
        why: "It handles reconnection, a fallback transport, and broadcasting out of the box, so there is far less connection-management code to write and maintain.",
      },
    ],
    architecture: {
      nodes: [
        { id: "a", label: "Browser A", layer: "client", x: 20, y: 40, note: "Opens a persistent Socket.IO connection and emits a message event when the user sends." },
        { id: "server", label: "Socket.IO server", layer: "api", x: 260, y: 108, note: "Node server that keeps connections open, receives message events and broadcasts them to connected clients. Uses WebSockets, with HTTP long-polling as a fallback." },
        { id: "b", label: "Browser B", layer: "client", x: 500, y: 176, note: "Receives the broadcast and renders the message instantly, with no polling or page reload." },
      ],
      edges: [
        { from: "a", to: "server", label: "message" },
        { from: "server", to: "b", label: "broadcast" },
      ],
    },
    size: "md",
    status: "demo",
    links: {},
    image: "/projects/a-chat.png",
  },
  {
    slug: "myfood",
    title: "MyFood",
    summary: "Landing page for a food product.",
    description: "TODO",
    outcome: "Clean, responsive marketing page.",
    stack: ["HTML", "CSS", "JavaScript"],
    size: "sm",
    status: "demo",
    links: {},
    image: "/projects/myfood.png",
  },
  {
    slug: "nft-landing",
    title: "NFT Landing Page",
    summary: "Landing page concept with original branding.",
    description: "TODO",
    outcome: "Responsive landing page with original brand and assets.",
    stack: ["HTML", "CSS", "JavaScript"],
    size: "sm",
    status: "demo",
    links: {},
    image: "/projects/nft-landing.png",
  },
  {
    slug: "login-form",
    title: "Login Form",
    summary: "Styled login form with client-side validation.",
    description: "TODO",
    outcome: "Accessible form with validation states.",
    stack: ["HTML", "CSS", "JavaScript"],
    size: "sm",
    status: "demo",
    links: {},
    image: "/projects/login-form.png",
  },
  {
    slug: "analog-clock",
    title: "Analog Clock",
    summary: "Live analog clock.",
    description: "TODO",
    outcome: "Smooth live clock built without libraries.",
    stack: ["HTML", "CSS", "JavaScript"],
    size: "sm",
    status: "demo",
    links: {},
    image: "/projects/analog-clock.png",
  },
  {
    slug: "bus-scene",
    title: "Animated Bus Scene",
    summary: "CSS-animated bus scene.",
    description: "TODO",
    outcome: "Pure CSS animation scene.",
    stack: ["HTML", "CSS"],
    size: "sm",
    status: "demo",
    links: {},
    image: "/projects/bus-scene.png",
  },
  {
    slug: "tic-tac-toe",
    title: "Tic-Tac-Toe",
    summary: "Classic game with win detection.",
    description: "TODO",
    outcome: "Playable game with win and draw detection.",
    stack: ["HTML", "CSS", "JavaScript"],
    size: "sm",
    status: "demo",
    links: {},
    image: "/projects/tic-tac-toe.png",
  },
];
