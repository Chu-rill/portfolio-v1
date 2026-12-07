import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Section } from "../common/Section";
import type { Certification } from "../../types";
import {
  monthYear,
  sortCertifications,
  validity,
} from "../../lib/certifications";

const isExternal = (url: string) => /^https?:\/\//.test(url);

export function CertificationList({
  certifications,
}: {
  certifications: Certification[];
}) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {certifications.map((cert) => (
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
              <span className="block text-muted sm:inline">{cert.issuer}</span>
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
            {(cert.expiryDate || cert.credentialId || cert.credentialUrl) && (
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                {cert.expiryDate && <span>{validity(cert.expiryDate)}</span>}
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
                    {isExternal(cert.credentialUrl)
                      ? "View credential"
                      : "View certificate (PDF)"}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

const HOME_LIMIT = 3;

// Home page: the top three, with a route to the full list.
export function CertificationsSection({
  certifications,
}: {
  certifications: Certification[];
}) {
  if (certifications.length === 0) return null;

  return (
    <Section
      id="certifications"
      title="Certifications"
      aside={
        <Link to="/certifications" className="link">
          All certificates
        </Link>
      }
    >
      <CertificationList
        certifications={sortCertifications(certifications).slice(0, HOME_LIMIT)}
      />
    </Section>
  );
}
