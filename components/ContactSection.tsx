"use client";

import { TypewriterHeading } from "@/components/TypewriterHeading";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Github, Linkedin, Mail, Send, Terminal } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";

type State = "idle" | "sending" | "sent";

const links = [
  { icon: Mail, protocol: "mailto", value: "hassanmezher084@gmail.com", href: "mailto:hassanmezher084@gmail.com" },
  { icon: Github, protocol: "git", value: "github.com/hassanlmezher", href: "https://github.com/hassanlmezher" },
  { icon: Linkedin, protocol: "https", value: "linkedin.com/in/hassan-mezher", href: "https://www.linkedin.com/in/hassan-mezher-7475b6304/" },
];

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<State>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== "idle") return;
    setState("sending");
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.setTimeout(() => {
      window.location.href = `mailto:hassanmezher084@gmail.com?subject=${encodeURIComponent("Portfolio contact")}&body=${encodeURIComponent(body)}`;
      setState("sent");
    }, 650);
  }

  const inputClass = "w-full border-0 bg-transparent px-0 py-2 font-mono text-sm outline-none placeholder:text-[var(--subtle)]";

  return (
    <section id="contact" className="section-divider py-20 sm:py-28 lg:py-36">
      <div className="section-wrap">
        <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:items-end">
          <div><span className="section-index">03 / contact.sh</span></div>
          <div>
            <TypewriterHeading eyebrow="connection =" code="ssh">Let&apos;s build something.</TypewriterHeading>
            <p className="mt-7 max-w-2xl text-base leading-8" style={{ color: "var(--muted)" }}>
              Have a product to ship, a tricky interface to untangle, or a full-stack role with meaningful problems? Send the first commit.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
          <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col gap-3">
            {links.map(({ icon: Icon, protocol, value, href }, index) => (
              <motion.a
                key={protocol}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="group flex items-center gap-4 rounded-xl border p-4"
                style={{ borderColor: "var(--line)", background: "var(--surface)" }}
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg border" style={{ borderColor: "var(--line-bright)", color: index === 0 ? "var(--green)" : index === 1 ? "var(--foreground)" : "var(--sky)" }}><Icon size={17} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: "var(--subtle)" }}>{protocol}://</span>
                  <span className="mt-1 block truncate font-mono text-[11px]" style={{ color: "var(--foreground-soft)" }}>{value}</span>
                </span>
                <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: "var(--muted)" }} />
              </motion.a>
            ))}

            <div className="mt-2 rounded-xl border p-5" style={{ borderColor: "rgba(185,242,124,.22)", background: "var(--green-soft)" }}>
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold" style={{ color: "var(--green)" }}><span className="status-pulse size-1.5 rounded-full bg-[var(--green)]" /> process.env.AVAILABLE = true</div>
              <p className="mt-3 text-xs leading-6" style={{ color: "var(--muted)" }}>Open to full-time opportunities, freelance builds, and thoughtful collaborations. Typical response time: under 24 hours.</p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            onSubmit={handleSubmit}
            className="ide-panel"
          >
            <div className="ide-topbar">
              <div className="ide-dots"><span style={{ background: "#ed7968" }} /><span style={{ background: "#f0b860" }} /><span style={{ background: "#82ba68" }} /></div>
              <div className="ide-tab"><Terminal size={12} style={{ color: "var(--green)" }} /> new-message.sh</div>
              <span className="ml-auto pr-4 font-mono text-[9px]" style={{ color: "#697169" }}>zsh</span>
            </div>

            <div className="p-5 sm:p-8">
              <p className="font-mono text-[10px]" style={{ color: "var(--subtle)" }}># initialize a new conversation</p>
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <label className="block border-b pb-1" style={{ borderColor: "var(--line-bright)" }}>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.13em]" style={{ color: "var(--amber)" }}>const name =</span>
                  <input name="name" required autoComplete="name" placeholder={'"Your name"'} value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className={inputClass} style={{ color: "var(--foreground)" }} />
                </label>
                <label className="block border-b pb-1" style={{ borderColor: "var(--line-bright)" }}>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.13em]" style={{ color: "var(--amber)" }}>const email =</span>
                  <input name="email" type="email" required autoComplete="email" placeholder={'"you@domain.com"'} value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} className={inputClass} style={{ color: "var(--foreground)" }} />
                </label>
              </div>
              <label className="mt-7 block rounded-lg border p-4" style={{ borderColor: "var(--line)", background: "var(--panel-soft)" }}>
                <span className="block font-mono text-[9px] uppercase tracking-[0.13em]" style={{ color: "var(--amber)" }}>message.md</span>
                <textarea name="message" required rows={7} placeholder="Tell me about the problem, product, or opportunity..." value={form.message} onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))} className={`${inputClass} mt-2 resize-none leading-6`} style={{ color: "var(--foreground)" }} />
              </label>
            </div>

            <div className="terminal-strip flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p><span className="terminal-prompt">hassan@portfolio</span><span>:~/inbox $ </span><span style={{ color: "#d2d6cf" }}>git push origin hello</span></p>
              <button type="submit" disabled={state !== "idle"} className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-mono text-[10px] font-bold disabled:opacity-70" style={{ background: state === "sent" ? "var(--green-soft)" : "var(--green)", color: state === "sent" ? "var(--green)" : "#141810" }}>
                {state === "idle" && <><Send size={12} /> send_message()</>}
                {state === "sending" && <><span className="size-3 animate-spin rounded-full border border-current border-t-transparent" /> pushing…</>}
                {state === "sent" && <><Check size={12} /> draft_opened</>}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
