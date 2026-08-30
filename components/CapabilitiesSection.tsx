"use client";

import { capabilities } from "@/components/portfolio-data";
import { motion } from "framer-motion";

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="capability-scene scene-graphite">
      <div className="scene-shell">
        <div className="scene-kicker scene-kicker--light">
          <span>03</span>
          <span>Engineering Capabilities</span>
        </div>

        <div className="capability-scene__intro">
          <h2>Systems that hold up after the first impression.</h2>
          <p>
            The portfolio work spans frontend composition, backend structure, and the toolchain
            needed to move from prototype to shipped product.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((group, index) => (
            <motion.article
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.09, duration: 0.55 }}
            >
              <span>{group.index}</span>
              <h3>{group.label}</h3>
              <p>{group.body}</p>
              <div>
                {group.tags.map((tag) => (
                  <i key={tag}>{tag}</i>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
