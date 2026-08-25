import { ArrowUp, Code2, GitCommitHorizontal } from "lucide-react";

export function Footer() {
  return (
    <footer className="section-divider" style={{ background: "var(--background-raised)" }}>
      <div className="section-wrap py-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="grid size-9 place-items-center rounded-lg border font-mono text-[10px] font-bold" style={{ borderColor: "var(--line-bright)", color: "var(--green)" }}>&lt;HM/&gt;</span>
            <div>
              <p className="font-mono text-[10px]" style={{ color: "var(--foreground-soft)" }}>© 2026 Hassan Mezher</p>
              <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em]" style={{ color: "var(--subtle)" }}>designed &amp; engineered with intent</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9px]" style={{ color: "var(--subtle)" }}>
            <span className="flex items-center gap-1.5"><Code2 size={11} /> Next.js + TypeScript</span>
            <span className="flex items-center gap-1.5"><GitCommitHorizontal size={11} /> main@production</span>
            <a href="#hero" className="flex items-center gap-1.5 transition-colors hover:text-[var(--green)]">back_to_top() <ArrowUp size={11} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
