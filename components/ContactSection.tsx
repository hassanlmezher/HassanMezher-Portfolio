"use client";

import { profile } from "@/components/portfolio-data";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio contact")}&body=${encodeURIComponent(body)}`;
      setSending(false);
    }, 350);
  }

  return (
    <section id="contact" className="contact-scene scene-dark">
      <div className="scene-shell contact-scene__layout">
        <div>
          <div className="scene-kicker scene-kicker--light">
            <span>05</span>
            <span>Contact / Finale</span>
          </div>
          <h2 className="lit-word" data-cursor="LIGHT">
            Let&apos;s build the next useful thing.
          </h2>
          <p>
            Open to full-time opportunities, freelance builds, and thoughtful collaborations
            around product engineering, interface craft, and full-stack systems.
          </p>

          <div className="contact-links">
            <a href={`mailto:${profile.email}`} data-cursor="OPEN">
              <Mail size={16} />
              {profile.email}
              <ArrowUpRight size={14} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" data-cursor="OPEN">
              <Github size={16} />
              {profile.githubLabel}
              <ArrowUpRight size={14} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" data-cursor="OPEN">
              <Linkedin size={16} />
              {profile.linkedinLabel}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <label>
            <span>Name</span>
            <input
              required
              autoComplete="name"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            />
          </label>
          <label>
            <span>Email</span>
            <input
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
          </label>
          <label className="contact-form__message">
            <span>Message</span>
            <textarea
              required
              rows={7}
              value={form.message}
              onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            />
          </label>
          <button type="submit" disabled={sending} data-cursor="SEND">
            {sending ? "Opening draft" : "Send Message"}
            <Send size={15} />
          </button>
        </motion.form>
      </div>
    </section>
  );
}
