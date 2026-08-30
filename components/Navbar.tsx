"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["Work", "#work"],
  ["Capabilities", "#capabilities"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Beirut",
        }).format(new Date())
      );
    };
    update();
    const interval = window.setInterval(update, 30000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="site-nav">
      <a href="#hero" className="site-nav__brand" data-cursor="TOP" aria-label="Hassan Mezher home">
        <span>H.M.</span>
        <i />
      </a>

      <nav className="site-nav__links" aria-label="Primary navigation">
        {links.map(([label, href], index) => (
          <a key={href} href={href} data-cursor="GO">
            <span>{`0${index + 2}`}</span>
            {label}
          </a>
        ))}
      </nav>

      <div className="site-nav__status">
        <span>{time || "--:--"} BEY</span>
        <span>Available</span>
      </div>

      <button
        type="button"
        className="site-nav__toggle"
        onClick={() => setOpen((current) => !current)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X size={17} /> : <Menu size={17} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            {links.map(([label, href], index) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                <span>{`0${index + 2}`}</span>
                {label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
