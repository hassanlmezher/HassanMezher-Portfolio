"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function BootLoader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("hm-boot-complete");
    if (reduceMotion || seen) return;

    window.setTimeout(() => setVisible(true), 0);
    const started = performance.now();
    const duration = 1850;
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }

      sessionStorage.setItem("hm-boot-complete", "true");
      window.setTimeout(() => setVisible(false), 280);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="boot-loader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          aria-live="polite"
        >
          <div className="boot-loader__signal" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="boot-loader__meta">
            <span>INITIALIZING</span>
            <span>PORTFOLIO / HM</span>
          </div>
          <div className="boot-loader__readout">
            <span>{progress.toString().padStart(2, "0")}%</span>
            <span>{progress === 100 ? "SYSTEM READY" : "DIGITAL SIGNAL"}</span>
          </div>
          <div className="boot-loader__bar">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
