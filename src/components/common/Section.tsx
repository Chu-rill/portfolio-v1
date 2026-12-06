import type { ReactNode } from "react";
import { Container } from "./Container";

interface SectionProps {
  id: string;
  title: string;
  /** Optional link or note under the heading, e.g. "All posts". */
  aside?: ReactNode;
  children: ReactNode;
}

// One frame for every home section: hairline rule with a short accent mark over
// the label, heading in a narrow left
// column on wide screens, content in the main column.
export function Section({ id, title, aside, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-20">
      <Container size="lg">
        <div className="relative grid gap-6 border-t border-line py-14 before:absolute before:-top-px before:left-0 before:h-0.5 before:w-8 before:bg-accent sm:py-20 md:grid-cols-[10rem_1fr] md:gap-10">
          <div className="flex items-baseline justify-between gap-4 md:block">
            <h2 id={headingId} className="text-[15px] font-medium text-ink">
              {title}
            </h2>
            {aside && <div className="text-sm text-muted md:mt-2">{aside}</div>}
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </section>
  );
}
