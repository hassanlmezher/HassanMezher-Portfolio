"use client";

import { profile } from "@/components/portfolio-data";
import { motion } from "framer-motion";

const rows = [
  ["Name", profile.name],
  ["Education", profile.education],
  ["Experience", profile.experience],
  ["Location", profile.location],
];

export function ManifestoSection() {
  return (
    <section id="about" className="manifesto-scene scene-warm">
      <div className="scene-shell manifesto-scene__layout">
        <div className="scene-kicker">
          <span>01</span>
          <span>About / Introduction</span>
        </div>

        <motion.h2
          className="manifesto-scene__statement lit-word"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          data-cursor="LIGHT"
        >
          Product thinking, interface craft, and backend discipline in the same build loop.
        </motion.h2>

        <div className="manifesto-scene__aside">
          <p>
            Hassan is a Computer Science graduate and full-stack developer focused on the path
            from idea to deployed product. The work combines clear UX, maintainable code, and
            enough motion to make digital products feel alive.
          </p>

          <dl>
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
