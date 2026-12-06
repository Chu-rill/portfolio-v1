import { ArrowUpRight, Phone } from "lucide-react";
import { Section } from "../common/Section";
import { CopyEmail } from "../common/CopyEmail";
import { socialLinks } from "../../lib/socials";
import type { Profile } from "../../types";

export function Contact({ profile }: { profile: Profile }) {
  const elsewhere = socialLinks(profile.socials);

  return (
    <Section id="contact" title="Contact">
      <h3 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
        Let's work together
      </h3>
      <div className="mt-4 max-w-[56ch] space-y-3 text-lg leading-relaxed text-muted">
        <p>
          Open to co-op, internship and junior developer roles, plus freelance
          projects.
        </p>
        <p>
          Whether it's a web app, an API or something real-time, I'd like to
          hear about it.
        </p>
      </div>
      <p className="mt-3 text-sm text-muted">I usually reply within a day.</p>

      <p className="mt-8">
        <a
          id="contact-email"
          href={`mailto:${profile.email}`}
          className="[overflow-wrap:anywhere] text-xl font-medium tracking-[-0.01em] text-ink underline decoration-line-strong underline-offset-[6px] transition-colors hover:decoration-ink sm:text-2xl"
        >
          {profile.email}
        </a>
      </p>

      {profile.phone && (
        <p className="mt-3">
          <a
            href={`tel:${profile.phone.replace(/[^\d+]/g, "")}`}
            className="hit inline-flex items-center gap-2 font-mono text-base text-muted tabular transition-colors hover:text-ink"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">Phone: </span>
            {profile.phone}
          </a>
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <CopyEmail
          email={profile.email}
          targetId="contact-email"
          className="btn-primary"
        />
        {profile.resume && (
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener"
            className="btn-secondary"
          >
            Resume (PDF)
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">, opens in a new tab</span>
          </a>
        )}
      </div>

      {elsewhere.length > 0 && (
        <div className="mt-10">
          <p className="text-sm text-muted">Also on</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {elsewhere.map(({ name, url, Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-ink ring-1 ring-line transition-colors duration-150 hover:bg-hover hover:ring-line-strong"
                >
                  <Icon className="h-4 w-4" />
                  {name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
