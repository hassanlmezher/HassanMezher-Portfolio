"use client";

import { TechMark } from "@/components/TechMark";
import { TypewriterHeading } from "@/components/TypewriterHeading";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink, Figma, Github, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Project {
  name: string;
  short: string;
  description: string;
  stack: string[];
  video?: string;
  image?: string;
  accent: string;
  tag: string;
  href: string;
  linkLabel: string;
  metrics: [string, string][];
}
const devProjects: Project[] = [
  {
    name: "Shopora",
    short: "Multi-vendor commerce, engineered end to end.",
    description: "A responsive marketplace with separate merchant and admin workflows, secure JWT authentication, expressive shopping flows, and Playwright coverage across the critical paths.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "MongoDB", "Playwright"],
    video: "/projects-video/shopora.mp4",
    accent: "#f0b860",
    tag: "commerce / full-stack",
    href: "https://github.com/hassanlmezher/shopora-project",
    linkLabel: "View source",
    metrics: [["2", "portals"], ["JWT", "auth"], ["E2E", "tested"]],
  },
  {
    name: "Salon Pastel",
    short: "Premium booking without the booking friction.",
    description: "A mobile-first salon platform with dynamic availability, timezone-safe scheduling, an expressive motion system, and Supabase-backed appointment management.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase"],
    video: "/projects-video/salonPastel.mp4",
    accent: "#ed7968",
    tag: "booking / product",
    href: "https://github.com/hassanlmezher/Salon-Pastel",
    linkLabel: "View source",
    metrics: [["TZ", "aware"], ["RLS", "secured"], ["UX", "mobile-first"]],
  },
  {
    name: "InChouf",
    short: "A local discovery engine for Lebanon's Chouf.",
    description: "A curated discovery product helping people find restaurants, nature, stays, culture, sports, and nightlife—while giving local businesses a clear path to be discovered.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/inchouf_mockup.png",
    accent: "#79bd8b",
    tag: "discovery / production",
    href: "https://inchouf.com",
    linkLabel: "Visit live site",
    metrics: [["7+", "categories"], ["SEO", "ready"], ["LIVE", "online"]],
  },
];

const uiuxProjects: Project[] = [
  {
    name: "Medibooks",
    short: "Calm, accessible healthcare scheduling.",
    description: "A Figma-led medical booking experience with a structured information hierarchy and a focused path from discovering a doctor to confirming an appointment.",
    stack: ["Figma", "UI Design", "UX Research", "Prototyping", "User Flows"],
    video: "/projects-video/Medibooks.mov",
    accent: "#77b9d4",
    tag: "healthcare / ui-ux",
    href: "https://www.figma.com/proto/swTwysp1FVzGCEKVu5usEA/Assignment-2?node-id=142-879&t=3JccqDJHWsSGBhZc-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=156%3A2109",
    linkLabel: "Open prototype",
    metrics: [["A11Y", "focused"], ["5", "core flows"], ["HI-FI", "prototype"]],
  },
];

type Tab = "dev" | "uiux";

function ProjectPreview({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    videoRef.current?.play().catch(() => setPlaying(false));
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play(); else video.pause();
    setPlaying(!playing);
  }

  return (
    <div className="overflow-hidden rounded-xl border" style={{ borderColor: "var(--line-bright)", background: "#0b0d0c" }}>
      <div className="flex h-9 items-center gap-2 border-b px-3" style={{ borderColor: "rgba(255,255,255,.08)", background: "#111411" }}>
        <div className="flex gap-1.5"><span className="size-1.5 rounded-full bg-[#ed7968]" /><span className="size-1.5 rounded-full bg-[#f0b860]" /><span className="size-1.5 rounded-full bg-[#82ba68]" /></div>
        <div className="mx-auto flex max-w-[60%] flex-1 items-center justify-center rounded border px-3 py-1 font-mono text-[8px]" style={{ borderColor: "rgba(255,255,255,.07)", color: "#727a72" }}>
          localhost:3000/{project.name.toLowerCase().replaceAll(" ", "-")}
        </div>
        <span className="font-mono text-[8px]" style={{ color: "#707870" }}>•••</span>
      </div>
      <div className="group relative aspect-[16/10] overflow-hidden">
        {project.video ? (
          <video ref={videoRef} src={project.video} autoPlay muted loop playsInline preload="metadata" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        ) : (
          <Image src={project.image!} alt={`${project.name} website preview`} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        {project.video && (
          <button type="button" onClick={togglePlayback} className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-lg border backdrop-blur-md transition-transform hover:scale-105" style={{ borderColor: `${project.accent}66`, background: "rgba(10,12,10,.74)", color: project.accent }} aria-label={playing ? "Pause project preview" : "Play project preview"}>
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
        )}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded border px-2.5 py-1.5 font-mono text-[8px] backdrop-blur-md" style={{ borderColor: "rgba(255,255,255,.12)", background: "rgba(10,12,10,.7)", color: "#d5d8d1" }}>
          <span className="status-pulse size-1.5 rounded-full" style={{ background: project.accent }} /> preview.running
        </div>
      </div>
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="grid gap-8 border-t py-10 lg:grid-cols-[0.93fr_1.07fr] lg:gap-14 lg:py-16"
      style={{ borderColor: "var(--line)" }}
    >
      <div className={index % 2 === 1 ? "lg:order-2" : ""}>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: project.accent }}>0{index + 1} / {project.tag}</span>
          <span className="font-mono text-[9px]" style={{ color: "var(--subtle)" }}>status: shipped</span>
        </div>
        <h3 className="mt-7 font-[var(--font-outfit)] text-[clamp(2.5rem,5vw,5.4rem)] font-semibold leading-[0.88] tracking-[-0.06em]" style={{ color: "var(--foreground)" }}>{project.name}</h3>
        <p className="mt-5 max-w-lg font-mono text-sm leading-6" style={{ color: "var(--foreground-soft)" }}>{project.short}</p>
        <p className="mt-5 max-w-xl text-sm leading-7" style={{ color: "var(--muted)" }}>{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">{project.stack.map((tech) => <TechMark key={tech} name={tech} compact />)}</div>

        <div className="mt-7 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-lg border" style={{ borderColor: "var(--line)", background: "var(--line)" }}>
          {project.metrics.map(([value, label]) => (
            <div key={label} className="px-3 py-3" style={{ background: "var(--background-raised)" }}>
              <p className="font-mono text-sm font-bold" style={{ color: project.accent }}>{value}</p>
              <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em]" style={{ color: "var(--subtle)" }}>{label}</p>
            </div>
          ))}
        </div>

        <a href={project.href} target="_blank" rel="noreferrer" className="group mt-7 inline-flex items-center gap-3 border-b pb-1 font-mono text-[11px] font-semibold" style={{ borderColor: project.accent, color: "var(--foreground)" }}>
          {project.linkLabel === "View source" ? <Github size={14} style={{ color: project.accent }} /> : <ExternalLink size={14} style={{ color: project.accent }} />}
          {project.linkLabel}
          <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
      <motion.div className={index % 2 === 1 ? "lg:order-1" : ""} whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
        <ProjectPreview project={project} />
      </motion.div>
    </motion.article>
  );
}

export function WorkSection() {
  const [activeTab, setActiveTab] = useState<Tab>("dev");
  const projects = activeTab === "dev" ? devProjects : uiuxProjects;

  return (
    <section id="work" className="section-divider py-20 sm:py-28 lg:py-36" style={{ background: "var(--background-raised)" }}>
      <div className="section-wrap">
        <div className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:items-end">
          <div><span className="section-index">02 / projects.git</span></div>
          <div>
            <TypewriterHeading eyebrow="projects =" code="await">Selected commits.</TypewriterHeading>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
              <p className="max-w-xl text-sm leading-7" style={{ color: "var(--muted)" }}>Products where I owned the thinking as well as the implementation—from information architecture and interaction design to data models and deployment.</p>
              <div className="flex rounded-lg border p-1" style={{ borderColor: "var(--line)", background: "var(--background)" }}>
                {([
                  ["dev", "Development", Code2],
                  ["uiux", "UI / UX", Figma],
                ] as const).map(([id, label, Icon]) => (
                  <button key={id} type="button" onClick={() => setActiveTab(id)} className="relative flex items-center gap-2 rounded-md px-4 py-2 font-mono text-[10px]" style={{ color: activeTab === id ? "#151910" : "var(--muted)" }}>
                    {activeTab === id && <motion.span layoutId="project-tab" className="absolute inset-0 rounded-md" style={{ background: "var(--green)" }} transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                    <span className="relative z-10 flex items-center gap-2"><Icon size={12} /> {label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="mt-14">
            {projects.map((project, index) => <ProjectRow key={project.name} project={project} index={index} />)}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
