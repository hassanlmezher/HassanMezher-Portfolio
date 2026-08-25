import {
  Atom,
  Blocks,
  Braces,
  Database,
  Figma,
  GitBranch,
  Hexagon,
  Play,
  Server,
  Triangle,
  Wind,
  Zap,
} from "lucide-react";

type TechMarkProps = {
  name: string;
  compact?: boolean;
};

const techMeta: Record<
  string,
  { mark: string; color: string; icon?: typeof Atom }
> = {
  React: { mark: "", color: "#61dafb", icon: Atom },
  "Next.js": { mark: "N", color: "#f1efe8" },
  TypeScript: { mark: "TS", color: "#5da9e9" },
  JavaScript: { mark: "JS", color: "#f2cf55" },
  "Tailwind CSS": { mark: "", color: "#64c9d8", icon: Wind },
  "Framer Motion": { mark: "M", color: "#f4a85d" },
  "Node.js": { mark: "", color: "#8bc766", icon: Hexagon },
  Express: { mark: "ex", color: "#ddd9ce", icon: Server },
  PostgreSQL: { mark: "", color: "#78a6d0", icon: Database },
  MongoDB: { mark: "", color: "#79ba58", icon: Database },
  Prisma: { mark: "", color: "#d8d4ca", icon: Triangle },
  Supabase: { mark: "", color: "#72d69b", icon: Zap },
  Git: { mark: "", color: "#ed7657", icon: GitBranch },
  Playwright: { mark: "PW", color: "#9ccc6c", icon: Play },
  Figma: { mark: "", color: "#f08b66", icon: Figma },
  Vercel: { mark: "", color: "#f1efe8", icon: Triangle },
  Vite: { mark: "V", color: "#c69af6", icon: Zap },
  Zustand: { mark: "Z", color: "#d7a66d", icon: Blocks },
  "REST APIs": { mark: "{}", color: "#efb65f", icon: Braces },
  Postman: { mark: "P", color: "#ef7652" },
  "UI Design": { mark: "UI", color: "#ef927a" },
  "UX Research": { mark: "UX", color: "#eebf62" },
  Prototyping: { mark: "P", color: "#9bcf78" },
  "User Flows": { mark: "→", color: "#76b7d5" },
};

export function TechMark({ name, compact = false }: TechMarkProps) {
  const meta = techMeta[name] ?? { mark: name.slice(0, 2), color: "#b9f27c" };
  const Icon = meta.icon;

  return (
    <span className={`tech-chip ${compact ? "tech-chip--compact" : ""}`}>
      <span
        className="tech-chip__mark"
        style={{ color: meta.color, borderColor: `${meta.color}40` }}
        aria-hidden="true"
      >
        {Icon ? <Icon size={compact ? 13 : 15} strokeWidth={2} /> : meta.mark}
      </span>
      <span>{name}</span>
    </span>
  );
}
