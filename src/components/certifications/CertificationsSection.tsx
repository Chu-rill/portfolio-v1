import { ArrowUpRight } from "lucide-react";
import { Section } from "../common/Section";
import type { Certification } from "../../types";

/*
  Not rendered yet: certifications.json still holds placeholder entries.
  When the real certs are in, render <CertificationsSection certifications={...} />
  on the home page (between Experience and Writing) and remove this note.
*/

// Parse "YYYY-MM" or "YYYY-MM-DD" as a local date; `new Date("2024-07")` is UTC
// and shows the previous month in western timezones.
function parseDate(value: string): Date {
  const [y, m = 1, d = 1] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const monthYear = (value: string) =>
  parseDate(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });

function validity(cert: Certification): string {
  if (!cert.expiryDate) return "No expiry";
  return parseDate(cert.expiryDate) < new Date()
    ? `Expired ${monthYear(cert.expiryDate)}`
    : `Valid until ${monthYear(cert.expiryDate)}`;
}

export function CertificationsSection({
  certifications,
}: {
  certifications: Certification[];
}) {
  if (certifications.length === 0) return null;

  // Featured first, then newest first.
  const sorted = [...certifications].sort(
    (a, b) =>
      Number(b.featured) - Number(a.featured) ||
      parseDate(b.issueDate).getTime() - parseDate(a.issueDate).getTime(),
  );

  return (
    <Section id="certifications" title="Certifications">
      <ul className="divide-y divide-line border-y border-line">
        {sorted.map((cert) => (
          <li
            key={cert.id}
            className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <p className="font-mono text-[13px] leading-6 text-muted tabular">
              <time dateTime={cert.issueDate}>{monthYear(cert.issueDate)}</time>
            </p>
            <div className="min-w-0">
              <h3 className="text-base font-medium leading-6 text-ink">
                {cert.name}
                <span className="hidden text-muted sm:inline"> · </span>
                <span className="block text-muted sm:inline">
                  {cert.issuer}
                </span>
              </h3>
              {cert.description && (
                <p className="mt-1 max-w-[64ch] leading-relaxed text-muted">
                  {cert.description}
                </p>
              )}
              {cert.skills && cert.skills.length > 0 && (
                <p className="mt-2 font-mono text-xs text-muted">
                  {cert.skills.join(" · ")}
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <span>{validity(cert)}</span>
                {cert.credentialId && (
                  <span>
                    Credential ID{" "}
                    <span className="font-mono text-xs">
                      {cert.credentialId}
                    </span>
                  </span>
                )}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex items-center gap-1"
                  >
                    View credential
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
