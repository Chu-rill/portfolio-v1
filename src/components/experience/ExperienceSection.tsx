import { Section } from "../common/Section";
import type { Experience } from "../../types";

// Parse "YYYY-MM" (or "YYYY-MM-DD") as a local date. `new Date("2024-07")` is UTC
// midnight, which renders as the previous month in western timezones.
function parseMonth(dateString: string): Date {
  const [y, m = 1, d = 1] = dateString.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatMonth(dateString: string): string {
  return parseMonth(dateString).toLocaleDateString("en-US", { year: "numeric", month: "short" });
}

function range(e: Experience, monthly = true) {
  const fmt = monthly ? formatMonth : (s: string) => String(parseMonth(s).getFullYear());
  const end = e.current || !e.endDate ? "Present" : fmt(e.endDate);
  return `${fmt(e.startDate)} – ${end}`;
}

// Professional roles lead; community and student work follow.
const typeRank: Record<Experience["type"], number> = {
  "full-time": 0,
  contract: 0,
  "part-time": 0,
  freelance: 0,
  internship: 1,
  volunteer: 2,
  "student competition": 3,
};

const typeLabels: Record<Experience["type"], string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
  freelance: "Freelance",
  volunteer: "Volunteer",
  "student competition": "Student competition",
};

const isEarlier = (e: Experience) => e.type === "student competition";

export function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  const sorted = [...experiences].sort((a, b) => {
    const rank = (typeRank[a.type] ?? 9) - (typeRank[b.type] ?? 9);
    if (rank !== 0) return rank;
    return parseMonth(b.startDate).getTime() - parseMonth(a.startDate).getTime();
  });
  const main = sorted.filter((e) => !isEarlier(e));
  const earlier = sorted.filter(isEarlier);

  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-10">
        {main.map((e) => (
          <li key={e.id} className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <p className="font-mono text-[13px] leading-6 text-muted tabular">{range(e)}</p>
            <div className="min-w-0">
              <h3 className="text-base font-medium leading-6 text-ink">
                {e.role}
                <span className="text-muted"> · {e.company}</span>
              </h3>
              <p className="mt-1 text-sm text-muted">
                {typeLabels[e.type] ?? e.type}
                {e.location && ` · ${e.location}`}
              </p>
              {e.highlights.length > 0 && (
                <ul className="mt-3 max-w-[64ch] list-disc space-y-1.5 pl-4 leading-relaxed text-muted marker:text-faint">
                  {e.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
              {e.technologies && e.technologies.length > 0 && (
                <p className="mt-3 font-mono text-xs text-muted">{e.technologies.join(" · ")}</p>
              )}
            </div>
          </li>
        ))}
      </ol>

      {earlier.length > 0 && (
        <div className="mt-12 border-t border-line pt-6">
          <h3 className="text-sm text-muted">Earlier</h3>
          <ul className="mt-3 space-y-3">
            {earlier.map((e) => (
              <li key={e.id} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <p className="font-mono text-[13px] leading-6 text-muted tabular">{range(e, false)}</p>
                <p className="leading-6 text-ink">
                  {e.role}, {e.program ? `${e.program} · ` : ""}
                  {e.company}.{" "}
                  <span className="text-muted">{e.summary ?? e.highlights[0]}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
