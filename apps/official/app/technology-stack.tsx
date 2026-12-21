import {
  Atom,
  ClipboardCheck,
  CodeXml,
  Container,
  Database,
  Layers,
  Paintbrush,
  PanelsTopLeft,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import styles from "./technology-stack.module.css";

const rows = [
  {
    label: "Giao diện và đăng nhập",
    tools: [
      ["Next.js", Layers],
      ["React", Atom],
      ["TypeScript", CodeXml],
      ["Tailwind CSS", Paintbrush],
      ["shadcn/ui", PanelsTopLeft],
      ["Better Auth", ShieldCheck],
      ["Zod", ClipboardCheck],
    ],
  },
  {
    label: "Dữ liệu, AI và triển khai",
    tools: [
      ["PostgreSQL", Database],
      ["Drizzle ORM", Layers],
      ["Google Gemini", Sparkles],
      ["pg-boss", Workflow],
      ["Brave Search", Search],
      ["Docker Compose", Container],
      ["Caddy", Shield],
    ],
  },
] as const;

export function TechnologyStack({ className }: { className: string }) {
  return (
    <section
      id="cong-nghe"
      aria-labelledby="technology-title"
      className="bg-(--muted)"
    >
      <div className={className}>
        <h2
          id="technology-title"
          className="text-2xl/8 font-bold tracking-tight md:text-[2rem]/10"
        >
          Công nghệ
        </h2>

        <div className="mt-6 grid gap-3 md:mt-8">
          {rows.map(({ label, tools }) => (
            <div
              key={label}
              role="group"
              aria-label={label}
              className={styles.viewport}
            >
              <div className={styles.track}>
                {[false, true].map((duplicate) => (
                  <ul
                    key={duplicate ? "copy" : "original"}
                    aria-hidden={duplicate || undefined}
                    className={styles.group}
                  >
                    {tools.map(([tool, Icon]) => (
                      <li
                        key={tool}
                        className={
                          styles.chip +
                          " border-border/70 bg-(--card) text-(--card-foreground)"
                        }
                      >
                        <Icon
                          aria-hidden="true"
                          size={20}
                          strokeWidth={1.75}
                          className="text-muted-foreground shrink-0"
                        />
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
