"use client";

import { projects } from "@/components/portfolio-data";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import { useRef, type CSSProperties } from "react";

function WorkTitleTransition() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.55, 1], [0.76, 1.06, 1.22]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.78, 1], [0.18, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [84, -84]);

  return (
    <div ref={ref} className="work-transition scene-dark">
      <motion.div className="work-transition__word lit-word" style={{ scale, opacity, y }} data-cursor="LIGHT">
        Selected Work
      </motion.div>
      <div className="work-transition__meta">
        <span>02</span>
        <span>Project reel</span>
      </div>
    </div>
  );
}

function ProjectMedia({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="project-scene__media" data-cursor="VIEW">
      <div className="project-scene__browser">
        <span />
        <span />
        <span />
      </div>
      {project.mediaType === "video" ? (
        <video src={project.media} autoPlay muted loop playsInline preload="metadata" />
      ) : (
        <Image src={project.media} alt={`${project.name} project preview`} fill sizes="(max-width: 900px) 100vw, 56vw" />
      )}
      <div className="project-scene__scan" aria-hidden="true" />
    </div>
  );
}

function ProjectScene({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const isSource = project.linkLabel === "Source Code" || project.linkLabel === "Live Platform";
  return (
    <motion.article
      className={`project-scene project-scene--${project.surface} glass`}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-140px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{ "--project-accent": project.accent, margin: '20px', borderRadius: '24px' } as CSSProperties}
    >
      <div className="project-scene__copy">
        <div className="project-scene__eyebrow">
          <span>{`Project ${String(index + 1).padStart(2, "0")}`}</span>
          <span>{project.eyebrow}</span>
        </div>
        <h3 className="lit-word" data-cursor="LIGHT">
          {project.name}
        </h3>
        <p className="project-scene__statement">{project.statement}</p>
        <p className="project-scene__description">{project.description}</p>

        <dl className="project-scene__meta">
          {project.meta.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="project-scene__stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <a href={project.href} target="_blank" rel="noreferrer" className="project-scene__link" data-cursor="OPEN">
          {isSource ? <Github size={15} /> : <ExternalLink size={15} />}
          {project.linkLabel}
          <ArrowUpRight size={15} />
        </a>
      </div>

      <ProjectMedia project={project} />
    </motion.article>
  );
}

export function WorkSection() {
  return (
    <section id="work">
      <WorkTitleTransition />
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectScene key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
