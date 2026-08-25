"use client";

import { TechMark } from "@/components/TechMark";
import { usePortfolioStore } from "@/lib/store";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpenText, Download, Github, Linkedin } from "lucide-react";

const ticker = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Framer Motion",
  "Git",
  "Playwright",
  "Supabase",
];

const lines = [
  <><span className="syntax-keyword">type</span> <span className="syntax-name">Developer</span> <span className="syntax-punctuation">= {'{'}</span></>,
  <>&nbsp;&nbsp;<span className="syntax-name">name</span><span className="syntax-punctuation">:</span> <span className="syntax-string">&quot;Hassan Mezher&quot;</span><span className="syntax-punctuation">,</span></>,
  <>&nbsp;&nbsp;<span className="syntax-name">role</span><span className="syntax-punctuation">:</span> <span className="syntax-string">&quot;Full-Stack Developer&quot;</span><span className="syntax-punctuation">,</span></>,
  <>&nbsp;&nbsp;<span className="syntax-name">focus</span><span className="syntax-punctuation">:</span> <span className="syntax-punctuation">[</span><span className="syntax-string">&quot;products&quot;</span><span className="syntax-punctuation">,</span> <span className="syntax-string">&quot;APIs&quot;</span><span className="syntax-punctuation">,</span> <span className="syntax-string">&quot;UX&quot;</span><span className="syntax-punctuation">],</span></>,
  <>&nbsp;&nbsp;<span className="syntax-name">location</span><span className="syntax-punctuation">:</span> <span className="syntax-string">&quot;Lebanon · Remote&quot;</span><span className="syntax-punctuation">,</span></>,
  <>&nbsp;&nbsp;<span className="syntax-name">status</span><span className="syntax-punctuation">:</span> <span className="syntax-function">ship</span><span className="syntax-punctuation">(&quot;quality software&quot;),</span></>,
  <><span className="syntax-punctuation">{'}'}</span> <span className="syntax-keyword">as const</span><span className="syntax-punctuation">;</span></>,
];

export function HeroSection() {
  const { setDocsDrawerOpen } = usePortfolioStore();

  return (
    <section id="hero" className="px-0 pb-0 pt-8 sm:pt-14 lg:pt-20">
      <div className="section-wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-7 flex items-center gap-3"
            >
              <span className="section-index">00 / index.tsx</span>
              <span className="h-px flex-1" style={{ background: "var(--line)" }} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="mb-4 font-mono text-xs"
              style={{ color: "var(--amber)" }}
            >
              <span style={{ color: "var(--coral)" }}>export default</span> function Portfolio()
            </motion.p>

            <h1 className="font-[var(--font-outfit)] text-[clamp(3.65rem,8vw,7.9rem)] font-semibold leading-[0.8] tracking-[-0.07em]">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                Hassan
              </motion.span>
              <motion.span
                className="block"
                style={{ color: "var(--green)" }}
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                Mezher<span style={{ color: "var(--coral)" }}>.</span>
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="mt-8 border-l pl-5"
              style={{ borderColor: "var(--line-bright)" }}
            >
              <p className="font-mono text-[clamp(1rem,2vw,1.35rem)]" style={{ color: "var(--foreground-soft)" }}>
                Full-stack developer <span style={{ color: "var(--subtle)" }}>who builds</span>
                <br />
                <span className="inline-block overflow-hidden whitespace-nowrap align-bottom [animation:cursor-blink_1s_step-end_infinite]" style={{ color: "var(--green)" }}>
                  software that feels crafted._
                </span>
              </p>
              <p className="mt-4 max-w-lg text-sm leading-7 sm:text-base" style={{ color: "var(--muted)" }}>
                Computer Science graduate turning product ideas into fast interfaces, dependable APIs, and production-ready experiences.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.5 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a href="#work" className="group inline-flex items-center gap-2 rounded-lg px-5 py-3 font-mono text-[11px] font-bold" style={{ background: "var(--green)", color: "#13170f" }}>
                ./view-work <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
              </a>
              <a href="/Hassan_Mezher_CV.pdf" download="Hassan_Mezher_CV.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border px-5 py-3 font-mono text-[11px] font-bold transition-colors hover:bg-[var(--panel-soft)]" style={{ borderColor: "var(--line-bright)", color: "var(--foreground-soft)" }}>
                <Download size={14} /> resume.pdf
              </a>
              <button type="button" onClick={() => setDocsDrawerOpen(true)} className="inline-flex items-center gap-2 rounded-lg border px-4 py-3 font-mono text-[11px] transition-colors hover:bg-[var(--panel-soft)]" style={{ borderColor: "var(--line)", color: "var(--muted)" }}>
                <BookOpenText size={14} /> API docs
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-7 flex items-center gap-5"
            >
              <a href="https://github.com/hassanlmezher" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-mono text-[10px] transition-colors hover:text-[var(--foreground)]" style={{ color: "var(--subtle)" }}><Github size={14} /> GitHub</a>
              <a href="https://www.linkedin.com/in/hassan-mezher-7475b6304/" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-mono text-[10px] transition-colors hover:text-[var(--foreground)]" style={{ color: "var(--subtle)" }}><Linkedin size={14} /> LinkedIn</a>
              <a href="#contact" className="flex items-center gap-1 font-mono text-[10px] transition-colors hover:text-[var(--foreground)]" style={{ color: "var(--subtle)" }}>Contact <ArrowUpRight size={12} /></a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 4 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative [perspective:1200px]"
          >
            <div className="absolute -inset-8 -z-10 rounded-full opacity-50 blur-3xl" style={{ background: "radial-gradient(circle, var(--green-soft), transparent 65%)" }} />
            <div className="ide-panel">
              <div className="ide-topbar">
                <div className="ide-dots">
                  <span style={{ background: "#ed7968" }} />
                  <span style={{ background: "#f0b860" }} />
                  <span style={{ background: "#82ba68" }} />
                </div>
                <div className="ide-tab"><span style={{ color: "#5da9e9" }}>TS</span> developer.ts</div>
                <span className="ml-auto hidden pr-4 font-mono text-[9px] sm:block" style={{ color: "#626a62" }}>hassan-portfolio / src</span>
              </div>

              <div className="grid min-h-[410px] grid-cols-[44px_1fr] sm:grid-cols-[58px_1fr]">
                <div className="border-r py-4" style={{ borderColor: "var(--panel-line)", background: "#0d100d" }}>
                  {["⌘", "⌕", "⑂", "▷", "⬡"].map((icon, index) => (
                    <motion.div key={icon} animate={index === 2 ? { color: ["#626a62", "#b9f27c", "#626a62"] } : undefined} transition={{ duration: 3, repeat: Infinity }} className="grid h-11 place-items-center font-mono text-sm" style={{ color: "#626a62" }}>{icon}</motion.div>
                  ))}
                </div>
                <div className="overflow-hidden py-5 sm:py-7">
                  <p className="mb-4 px-4 font-mono text-[10px] sm:px-5" style={{ color: "#657064" }}>{"// building the web, one useful abstraction at a time"}</p>
                  {lines.map((line, index) => (
                    <motion.div
                      key={index}
                      className="code-line"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.65 + index * 0.08, duration: 0.25 }}
                    >
                      <span className="code-line__number">{index + 1}</span>
                      <span className="whitespace-nowrap">{line}</span>
                    </motion.div>
                  ))}

                  <motion.div
                    className="mx-4 mt-7 grid grid-cols-3 gap-2 sm:mx-5"
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: 1.2 } } }}
                  >
                    {[
                      ["04", "products", "shipped"],
                      ["03", "layers", "owned"],
                      ["24h", "typical", "response"],
                    ].map(([value, label, sub]) => (
                      <motion.div key={label} variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }} className="rounded-lg border p-3" style={{ borderColor: "var(--panel-line)", background: "rgba(255,255,255,.025)" }}>
                        <p className="font-mono text-lg font-bold" style={{ color: "var(--green)" }}>{value}</p>
                        <p className="mt-1 font-mono text-[8px] uppercase tracking-wider" style={{ color: "#7e867d" }}>{label}<br />{sub}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>

              <div className="terminal-strip p-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="terminal-prompt">hassan@portfolio</span><span>:</span><span style={{ color: "#77b9d4" }}>~/workspace</span><span>$</span>
                  <motion.span initial={{ width: 0 }} animate={{ width: "auto" }} transition={{ duration: 1.5, delay: 1.1 }} className="overflow-hidden whitespace-nowrap">npm run build</motion.span>
                  <span className="cursor-blink inline-block h-3 w-1.5" style={{ background: "var(--green)" }} />
                </div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="mt-1" style={{ color: "#7fa968" }}>✓ compiled successfully · ready to deploy</motion.p>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-1, 1, -1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 -top-5 hidden rounded-lg border px-3 py-2 font-mono text-[9px] sm:block"
              style={{ borderColor: "rgba(185,242,124,.28)", background: "var(--surface-solid)", color: "var(--green)" }}
            >
              ● production ready
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="mt-16 overflow-hidden border-y py-3 sm:mt-24" style={{ borderColor: "var(--line)", background: "var(--background-raised)" }}>
        <div className="ticker-track flex w-max gap-2 px-2">
          {[...ticker, ...ticker].map((tech, index) => <TechMark key={`${tech}-${index}`} name={tech} compact />)}
        </div>
      </div>
    </section>
  );
}
