import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <span>06 / Closing Frame</span>
      <p>© 2026 Hassan Mezher</p>
      <a href="#hero" data-cursor="TOP">
        Back to top <ArrowUp size={13} />
      </a>
    </footer>
  );
}
