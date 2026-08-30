"use client";

import { profile } from "@/components/portfolio-data";
import { SignalField } from "@/components/SignalField";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { useRef } from "react";

const cinemaEase = [0.76, 0, 0.24, 1] as const;

const wordVariants: Variants = {
  hidden: { y: "110%" },
  visible: (index: number) => ({
    y: 0,
    transition: { delay: 0.25 + index * 0.12, duration: 0.9, ease: cinemaEase },
  }),
};

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section id="hero" ref={ref} className="hero-scene scene-dark">
      <SignalField />
      <div className="hero-scene__grid" aria-hidden="true" />

      <div className="hero-scene__meta hero-scene__meta--top">
        <span>{profile.name}</span>
        <span>{profile.role}</span>
        <span>{profile.location}</span>
      </div>

      <motion.div className="hero-scene__title" style={{ scale, y }}>
        {["Creative", "Software", "Engineer"].map((word, index) => (
          <div className="mask-line" key={word}>
            <motion.span variants={wordVariants} initial="hidden" animate="visible" custom={index}>
              {word}
            </motion.span>
          </div>
        ))}
      </motion.div>

      <motion.div
        className="hero-scene__identity"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p>
          I build digital products where engineering meets experience: fast interfaces,
          dependable APIs, and UI systems that feel deliberately crafted.
        </p>
        <div className="hero-actions">
          <a href="#work" className="signal-button signal-button--primary" data-cursor="VIEW">
            Selected Work <ArrowDown size={15} />
          </a>
          <a href={profile.cv} className="signal-button" target="_blank" rel="noreferrer" data-cursor="OPEN">
            CV <Download size={15} />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-scene__meta hero-scene__meta--bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.25, duration: 0.65 }}
      >
        <span>00 / Opening Titles</span>
        <span>Scroll to enter</span>
      </motion.div>
    </section>
  );
}
