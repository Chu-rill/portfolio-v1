import { Section } from "../common/Section";

interface StackGroup {
  label: string;
  items: string[];
}

// The projects above already list their own stacks; this is the toolbox at a glance.
const groups: StackGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "Go", "PHP", "C#"],
  },
  {
    label: "Backend and data",
    items: [
      "NestJS",
      "Node.js",
      "Express",
      "Spring Boot",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Redis",
    ],
  },
  { label: "Real-time", items: ["WebSockets", "Socket.IO", "WebRTC"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  {
    label: "Infrastructure and tools",
    items: ["Docker", "CI/CD", "Git", "Linux", "Jest", "Postman"],
  },
];

export function Stack() {
  return (
    <Section id="stack" title="Stack">
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
        {groups.map((g) => (
          <section
            key={g.label}
            aria-labelledby={`stack-${g.label}`}
            className="relative border-t border-line pt-4 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-6 before:bg-accent"
          >
            <h3 id={`stack-${g.label}`} className="text-sm text-muted">
              {g.label}
            </h3>
            <ul className="mt-3 space-y-1.5">
              {g.items.map((item) => (
                <li key={item} className="leading-6 text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
