export const profile = {
  name: "Hassan Mezher",
  role: "Full-Stack Web Developer, UI/UX Designer & AI Workflow Builder",
  location: "Lebanon / Remote & Relocation",
  pitch: "Crafting high-performance web applications, fluid user interfaces, and autonomous AI-driven automation systems.",
  education: "Computer Science Graduate",
  experience: "Hurdle Solutions",
  email: "hassanmezher084@gmail.com",
  github: "https://github.com/hassanlmezher",
  githubLabel: "github.com/hassanlmezher",
  linkedin: "https://www.linkedin.com/in/hassan-mezher-7475b6304/",
  linkedinLabel: "linkedin.com/in/hassan-mezher",
  cv: "/Hassan_Mezher_CV.pdf",
};

export const projects = [
  {
    name: "VAgent",
    eyebrow: "AI & Automation / Content Engine",
    statement: "Autonomous AI Agent & Content Engine",
    description:
      "Autonomous AI pipeline orchestrating multi-agent marketing workflows, daily synchronized multi-lingual video synthesis (Hamsa AI, Node.js, Remotion/FFmpeg), and automated job application intelligence.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "n8n",
      "Supabase",
      "Tailwind CSS",
      "Claude Code",
      "AI Architecture",
    ],
    media: "/projects-video/vagent.mp4", // Fallback or placeholder, image if video doesn't exist yet
    mediaType: "image",
    mediaFallback: "/vagent_mockup.png",
    href: "https://city.vagent.online",
    linkLabel: "Live Platform",
    accent: "#37D7E6",
    surface: "dark",
    meta: [
      ["Type", "Multi-Agent Systems"],
      ["Automation", "n8n / Hamsa AI"],
      ["Engine", "Remotion / FFmpeg"],
    ],
  },
  {
    name: "Shopora",
    eyebrow: "Commerce / Full-Stack Platform",
    statement: "High-converting full-stack e-commerce marketplace.",
    description:
      "Engineered multi-vendor marketplace with merchant & admin workflows, secure JWT auth, robust cart/checkout, Zustand state management, and Playwright end-to-end test coverage.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Zustand", "Tailwind CSS", "Playwright"],
    media: "/projects-video/shopora.mp4",
    mediaType: "video",
    href: "https://github.com/hassanlmezher/shopora-project",
    linkLabel: "Source Code",
    accent: "#74F0EE",
    surface: "graphite",
    meta: [
      ["Architecture", "Full-Stack"],
      ["Auth", "JWT / Security"],
      ["Testing", "Playwright E2E"],
    ],
  },
  {
    name: "Salon Pastel",
    eyebrow: "Product / Booking Platform",
    statement: "Modern booking & appointment management platform.",
    description:
      "Mobile-first salon application featuring dynamic real-time availability, timezone-safe slot booking, smooth motion system, and real-time Supabase appointment sync.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase"],
    media: "/projects-video/salonPastel.mp4",
    mediaType: "video",
    href: "https://github.com/hassanlmezher/Salon-Pastel",
    linkLabel: "Source Code",
    accent: "#C7B58A",
    surface: "warm",
    meta: [
      ["Frontend", "Next.js App Router"],
      ["Database", "Supabase Realtime"],
      ["UX Focus", "Mobile-First"],
    ],
  },
  {
    name: "Mobile Music Player PWA",
    eyebrow: "Offline PWA / Audio Engine",
    statement: "Zero-server offline PWA music ecosystem.",
    description:
      "Zero-server audio streaming app featuring IndexedDB local track caching, lockscreen background playback via native Media Session API, custom visualizers, and offline-first PWA architecture.",
    stack: ["React", "TypeScript", "IndexedDB", "Web Audio API", "Tailwind CSS", "PWA"],
    media: "/projects-video/Medibooks.mov", // keep video mock for preview
    mediaType: "video",
    href: "https://github.com/hassanlmezher",
    linkLabel: "View System",
    accent: "#A78BFA",
    surface: "dark",
    meta: [
      ["Storage", "IndexedDB"],
      ["API", "Media Session"],
      ["Capability", "100% Offline"],
    ],
  },
] as const;

export const capabilities = [
  {
    index: "01",
    label: "Frontend & Design",
    body: "Fluid interfaces, accessible component systems, micro-interactions, and precision layout craft.",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Framer Motion",
      "Three.js",
      "Figma (UI/UX Systems)",
    ],
  },
  {
    index: "02",
    label: "Backend & Data",
    body: "Resilient APIs, relational & document data modeling, authentication, and performant server architectures.",
    tags: ["Node.js", "Express", "MongoDB", "Supabase", "Prisma", "PostgreSQL / SQL", "REST APIs"],
  },
  {
    index: "03",
    label: "Automation & AI",
    body: "Autonomous multi-agent pipelines, AI content generation engines, synthetic media, and workflow orchestration.",
    tags: ["n8n", "Claude / LLM Agent Pipelines", "Automated Web Scraping", "TTS & Media Synthesis", "AI Agents"],
  },
  {
    index: "04",
    label: "DevOps & Systems",
    body: "Self-hosted server infrastructures, edge deployments, edge computing, and robust CI/CD loops.",
    tags: ["macOS / Apple Silicon", "Contabo VPS", "ZFS Local Servers", "Cloudflare Pages/Workers", "Vercel", "Git"],
  },
] as const;
