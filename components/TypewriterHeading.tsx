"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type TypewriterHeadingProps = {
  eyebrow: string;
  children: string;
  code?: string;
  align?: "left" | "center";
};

export function TypewriterHeading({
  eyebrow,
  children,
  code = "const",
  align = "left",
}: TypewriterHeadingProps) {
  const words = children.split(" ");
  const characters = Array.from(children);

  return (
    <motion.header
      className={`section-heading ${align === "center" ? "section-heading--center" : ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <motion.p
        className="section-heading__eyebrow"
        variants={{
          hidden: { opacity: 0, y: 8 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
        }}
      >
        <span>{code}</span> {eyebrow}
      </motion.p>
      <h2 className="section-heading__title" aria-label={children}>
        {words.map((word, wordIndex) => {
          const offset = words
            .slice(0, wordIndex)
            .reduce((total, previousWord) => total + previousWord.length + 1, 0);

          return (
            <span className="section-heading__word" aria-hidden="true" key={`${word}-${wordIndex}`}>
              {Array.from(word).map((character, characterIndex) => (
                <motion.span
                  key={`${character}-${characterIndex}`}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { delay: 0.12 + (offset + characterIndex) * 0.027, duration: 0.01 },
                    },
                  }}
                >
                  {character}
                </motion.span>
              ))}
            </span>
          );
        }).reduce<ReactNode[]>((result, word, index) => {
          result.push(word);
          if (index < words.length - 1) result.push(" ");
          return result;
        }, [])}
        <motion.span
          aria-hidden="true"
          className="section-heading__cursor"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: [0, 1, 1, 0],
              transition: {
                delay: 0.12 + characters.length * 0.027,
                duration: 0.9,
                repeat: 1,
              },
            },
          }}
        />
      </h2>
    </motion.header>
  );
}
