"use client";

import { usePortfolioStore } from "@/lib/store";
import { AnimatePresence, motion } from "framer-motion";
import { Braces, FileCode2, FolderGit2, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "about.ts", href: "#api", icon: Braces, index: "01" },
  { label: "work.git", href: "#work", icon: FolderGit2, index: "02" },
  { label: "contact.sh", href: "#contact", icon: Terminal, index: "03" },
];

export function Navbar() {
  const { theme, toggleTheme, mobileNavOpen, setMobileNavOpen } = usePortfolioStore();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("hm-theme") as "light" | "dark" | null;
    if (saved && saved !== theme) usePortfolioStore.getState().setTheme(saved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ borderColor: "var(--line)", background: "var(--nav)", backdropFilter: "blur(18px)" }}
    >
      <div
        ref={progressRef}
        className="absolute inset-x-0 bottom-0 h-px origin-left"
        style={{ transform: "scaleX(0)", background: "var(--green)" }}
      />

      <div className="mx-auto flex h-[66px] max-w-[1440px] items-stretch px-4 sm:px-7">
        <a href="#hero" className="group flex items-center gap-3 pr-5 sm:pr-8" aria-label="Hassan Mezher, home">
          <span
            className="grid size-9 place-items-center rounded-lg border font-mono text-[11px] font-black transition-transform group-hover:-rotate-3"
            style={{ borderColor: "var(--line-bright)", background: "var(--surface-solid)", color: "var(--green)" }}
          >
            &lt;HM/&gt;
          </span>
          <span className="hidden sm:block">
            <span className="block font-mono text-[11px] font-semibold" style={{ color: "var(--foreground)" }}>
              hassan.mezher
            </span>
            <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: "var(--subtle)" }}>
              full-stack.dev
            </span>
          </span>
        </a>

        <nav className="hidden flex-1 items-stretch border-l md:flex" style={{ borderColor: "var(--line)" }}>
          {NAV_LINKS.map(({ label, href, icon: Icon, index }) => (
            <a
              key={href}
              href={href}
              className="group flex items-center gap-2.5 border-r px-5 font-mono text-[11px] transition-colors hover:bg-[var(--panel-soft)]"
              style={{ borderColor: "var(--line)", color: "var(--muted)" }}
            >
              <Icon size={13} className="transition-colors group-hover:text-[var(--green)]" />
              <span className="text-[9px]" style={{ color: "var(--subtle)" }}>{index}</span>
              <span className="group-hover:text-[var(--foreground)]">{label}</span>
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 pl-4">
          <div className="mr-2 hidden items-center gap-2 lg:flex">
            <span className="status-pulse size-1.5 rounded-full" style={{ background: "var(--green)" }} />
            <span className="font-mono text-[9px] uppercase tracking-[0.12em]" style={{ color: "var(--muted)" }}>
              available
            </span>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="grid size-9 place-items-center rounded-lg border transition-transform hover:-translate-y-0.5"
            style={{ borderColor: "var(--line)", background: "var(--panel-soft)", color: "var(--muted)" }}
          >
            {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
          </button>
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg px-4 py-2.5 font-mono text-[10px] font-bold sm:flex"
            style={{ background: "var(--green)", color: "#141810" }}
          >
            <FileCode2 size={13} /> start_a_project()
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-lg border md:hidden"
            style={{ borderColor: "var(--line)", color: "var(--muted)" }}
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            aria-label="Toggle navigation"
            aria-expanded={mobileNavOpen}
          >
            {mobileNavOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNavOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t px-4 py-3 md:hidden"
            style={{ borderColor: "var(--line)", background: "var(--background)" }}
          >
            {NAV_LINKS.map(({ label, href, icon: Icon, index }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileNavOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 font-mono text-xs"
                style={{ color: "var(--muted)" }}
              >
                <span style={{ color: "var(--subtle)" }}>{index}</span>
                <Icon size={14} style={{ color: "var(--green)" }} />
                {label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
