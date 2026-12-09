"use client";

import { profile } from "@/components/portfolio-data";
import { motion } from "framer-motion";

const journey = [
  {
    label: "Education",
    title: profile.education,
    body: "A technical foundation for product engineering, data structures, web systems, and disciplined problem solving.",
  },
  {
    label: "Experience",
    title: profile.experience,
    body: "Production and team software context, reflected in the portfolio's emphasis on maintainable delivery rather than isolated visuals.",
  },
  {
    label: "Current Focus",
    title: "Full-stack product work",
    body: "Interfaces, APIs, authentication, booking flows, commerce systems, discovery platforms, and high-fidelity prototypes.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="experience-scene scene-warm">
      <div className="scene-shell experience-scene__layout">
        <div>
          <div className="scene-kicker">
            <span>04</span>
            <span>Experience / Journey</span>
          </div>
          <h2 className="lit-word" data-cursor="LIGHT">
            Built through study, production context, and independent product work.
          </h2>
        </div>

        <div className="timeline">
          {journey.map((item, index) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, x: 34 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p>{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
