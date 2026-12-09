"use client";

import { capabilities } from "@/components/portfolio-data";
import { motion } from "framer-motion";
import { Code2, Database, Cpu, Globe } from "lucide-react";

const icons = [Code2, Database, Cpu, Globe];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="capability-scene scene-graphite">
      <div className="scene-shell">
        <div className="scene-kicker scene-kicker--light">
          <span>03</span>
          <span>Engineering Capabilities</span>
        </div>

        <div className="capability-scene__intro">
          <h2 className="lit-word" data-cursor="LIGHT">
            Technical expertise & Architecture
          </h2>
          <p>
            Building resilient systems across the full stack, from fluid UI layers to autonomous AI workflows.
          </p>
        </div>

        <div className="bento-grid mt-16">
          {capabilities.map((group, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.article
                key={group.label}
                className={`bento-item glass ${index === 0 || index === 3 ? "col-span-2" : "col-span-1"}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.09, duration: 0.55 }}
              >
                <div className="flex items-center justify-between mb-8">
                  <Icon className="text-cyan" size={24} />
                  <span className="font-mono text-[10px] opacity-40">{group.index}</span>
                </div>
                <h3 className="text-xl font-bold mb-4">{group.label}</h3>
                <p className="text-sm opacity-60 leading-relaxed mb-8">{group.body}</p>
                <div className="flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.05] text-[10px] font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
