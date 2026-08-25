"use client";

import { TechMark } from "@/components/TechMark";
import { TypewriterHeading } from "@/components/TypewriterHeading";
import { usePortfolioStore } from "@/lib/store";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpenText, Braces, Layers3, Server, Wrench } from "lucide-react";

const skillGroups = [
  {
    number: "01",
    label: "client_layer",
    icon: Layers3,
    accent: "var(--sky)",
    description: "Interfaces with strong hierarchy, motion, and responsive behavior.",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Framer Motion"],
  },
  {
    number: "02",
    label: "server_layer",
    icon: Server,
    accent: "var(--green)",
    description: "Secure APIs and data layers built to stay maintainable.",
    items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    number: "03",
    label: "toolchain",
    icon: Wrench,
    accent: "var(--amber)",
    description: "A pragmatic shipping loop from prototype to production.",
    items: ["Git", "Supabase", "Playwright", "Postman", "Figma", "Vercel"],
  },
];

const profileLines = [
  ["name", "Hassan Mezher"],
  ["role", "Full-Stack Developer"],
  ["education", "Computer Science Graduate"],
  ["experience", "Hurdle Solutions"],
  ["location", "Lebanon · Remote"],
  ["principle", "Make it useful. Make it clear."],
];

export function ApiSection() {
  const { setDocsDrawerOpen } = usePortfolioStore();

  return (
    <section id="api" className="section-divider py-20 sm:py-28 lg:py-36">
      <div className="section-wrap">
        <div className="mb-16 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <span className="section-index">01 / about.ts</span>
          </div>
          <div>
            <TypewriterHeading eyebrow="about =" code="const">Code with context.</TypewriterHeading>
            <p className="mt-7 max-w-2xl text-base leading-8" style={{ color: "var(--muted)" }}>
              I care about the entire path from idea to deployed product—not only whether the code works, but whether the interface communicates, the API stays predictable, and the result is pleasant to use.
            </p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
          <motion.article
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="ide-panel flex min-h-full flex-col"
          >
            <div className="ide-topbar">
              <div className="ide-dots"><span style={{ background: "#ed7968" }} /><span style={{ background: "#f0b860" }} /><span style={{ background: "#82ba68" }} /></div>
              <div className="ide-tab"><Braces size={12} style={{ color: "var(--amber)" }} /> profile.json</div>
            </div>
            <div className="flex-1 px-1 py-6 sm:px-3">
              <div className="code-line"><span className="code-line__number">1</span><span className="syntax-punctuation">{'{'}</span></div>
              {profileLines.map(([key, value], index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: 7 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.055 }}
                  className="code-line"
                >
                  <span className="code-line__number">{index + 2}</span>
                  <span>&nbsp;&nbsp;<span className="syntax-name">&quot;{key}&quot;</span><span className="syntax-punctuation">: </span><span className="syntax-string">&quot;{value}&quot;</span><span className="syntax-punctuation">,</span></span>
                </motion.div>
              ))}
              <div className="code-line"><span className="code-line__number">8</span><span className="syntax-punctuation">{'}'}</span></div>
            </div>
            <div className="border-t p-4 sm:p-5" style={{ borderColor: "var(--panel-line)", background: "#0c0f0c" }}>
              <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.13em]" style={{ color: "#737b72" }}>
                <span>request status</span><span style={{ color: "var(--green)" }}>200 OK</span>
              </div>
              <button
                type="button"
                onClick={() => setDocsDrawerOpen(true)}
                className="group flex w-full items-center justify-between rounded-lg border px-4 py-3 font-mono text-[11px] transition-colors hover:bg-white/[0.03]"
                style={{ borderColor: "var(--panel-line)", color: "#c9cec6" }}
              >
                <span className="flex items-center gap-2"><BookOpenText size={14} style={{ color: "var(--green)" }} /> Open portfolio API</span>
                <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.article>

          <div className="grid gap-3">
            {skillGroups.map(({ number, label, icon: Icon, accent, description, items }, index) => (
              <motion.article
                key={label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="group grid gap-5 rounded-xl border p-5 transition-colors sm:grid-cols-[0.45fr_1fr] sm:p-6"
                style={{ borderColor: "var(--line)", background: "var(--surface)" }}
                whileHover={{ x: 5 }}
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-lg border" style={{ borderColor: `${accent}45`, color: accent, background: "var(--panel-soft)" }}><Icon size={17} /></span>
                    <div>
                      <span className="font-mono text-[9px]" style={{ color: "var(--subtle)" }}>{number}</span>
                      <h3 className="font-mono text-xs font-semibold" style={{ color: "var(--foreground)" }}>{label}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-6" style={{ color: "var(--muted)" }}>{description}</p>
                </div>
                <div className="flex flex-wrap content-center gap-2">
                  {items.map((item) => <TechMark key={item} name={item} />)}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-px overflow-hidden rounded-xl border sm:grid-cols-3" style={{ borderColor: "var(--line)", background: "var(--line)" }}>
          {[
            ["frontend", "Pixel-aware", "Interfaces should feel obvious before they feel impressive."],
            ["backend", "Failure-aware", "Good systems make edge cases visible and recoverable."],
            ["delivery", "Outcome-aware", "A feature is finished when it creates value in production."],
          ].map(([label, title, body]) => (
            <div key={label} className="p-6 sm:p-7" style={{ background: "var(--background-raised)" }}>
              <p className="font-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--coral)" }}>{`// ${label}`}</p>
              <p className="mt-3 font-[var(--font-outfit)] text-xl font-semibold" style={{ color: "var(--foreground)" }}>{title}</p>
              <p className="mt-2 text-xs leading-6" style={{ color: "var(--muted)" }}>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
