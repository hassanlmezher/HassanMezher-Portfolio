export const profile = {
  name: "Hassan Mezher",
  role: "Software Engineer / Creative Developer",
  location: "Lebanon / Remote",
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
    name: "Shopora",
    eyebrow: "Commerce / Full-stack",
    statement: "Multi-vendor commerce, engineered end to end.",
    description:
      "A responsive marketplace with separate merchant and admin workflows, secure JWT authentication, expressive shopping flows, and Playwright coverage across critical paths.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "MongoDB", "Playwright"],
    media: "/projects-video/shopora.mp4",
    mediaType: "video",
    href: "https://github.com/hassanlmezher/shopora-project",
    linkLabel: "Source",
    accent: "#37D7E6",
    surface: "dark",
    meta: [
      ["Role", "Full-stack"],
      ["Auth", "JWT"],
      ["Testing", "Playwright"],
    ],
  },
  {
    name: "Salon Pastel",
    eyebrow: "Booking / Product",
    statement: "Premium scheduling without the booking friction.",
    description:
      "A mobile-first salon platform with dynamic availability, timezone-safe scheduling, an expressive motion system, and Supabase-backed appointment management.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase"],
    media: "/projects-video/salonPastel.mp4",
    mediaType: "video",
    href: "https://github.com/hassanlmezher/Salon-Pastel",
    linkLabel: "Source",
    accent: "#C7B58A",
    surface: "warm",
    meta: [
      ["Role", "Product build"],
      ["Data", "Supabase"],
      ["UX", "Mobile-first"],
    ],
  },
  {
    name: "InChouf",
    eyebrow: "Discovery / Production",
    statement: "A local discovery engine for Lebanon's Chouf.",
    description:
      "A curated discovery product helping people find restaurants, nature, stays, culture, sports, and nightlife while giving local businesses a clear path to be discovered.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    media: "/inchouf_mockup.png",
    mediaType: "image",
    href: "https://inchouf.com",
    linkLabel: "Live site",
    accent: "#74F0EE",
    surface: "graphite",
    meta: [
      ["Status", "Live"],
      ["Focus", "Discovery"],
      ["Region", "Chouf"],
    ],
  },
  {
    name: "Medibooks",
    eyebrow: "Healthcare / UI-UX",
    statement: "Calm, accessible healthcare scheduling.",
    description:
      "A Figma-led medical booking experience with structured information hierarchy and a focused path from discovering a doctor to confirming an appointment.",
    stack: ["Figma", "UI Design", "UX Research", "Prototyping", "User Flows"],
    media: "/projects-video/Medibooks.mov",
    mediaType: "video",
    href: "https://www.figma.com/proto/swTwysp1FVzGCEKVu5usEA/Assignment-2?node-id=142-879&t=3JccqDJHWsSGBhZc-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=156%3A2109",
    linkLabel: "Prototype",
    accent: "#37D7E6",
    surface: "dark",
    meta: [
      ["Role", "UI/UX"],
      ["Format", "Prototype"],
      ["Flow", "Booking"],
    ],
  },
] as const;

export const capabilities = [
  {
    index: "01",
    label: "Interface Systems",
    body: "React, Next.js, TypeScript, motion, responsive UI, and product surfaces with clear hierarchy.",
    tags: ["React", "Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "Zustand"],
  },
  {
    index: "02",
    label: "Server Layers",
    body: "APIs, authentication, data models, and backend flows designed to stay predictable after launch.",
    tags: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    index: "03",
    label: "Shipping Practice",
    body: "A pragmatic loop through design, implementation, testing, source control, and deployment.",
    tags: ["Git", "Supabase", "Playwright", "Postman", "Figma", "Vercel"],
  },
] as const;
