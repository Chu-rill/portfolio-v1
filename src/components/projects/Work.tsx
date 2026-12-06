import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Section } from "../common/Section";
import type { Project } from "../../types";

interface WorkProps {
  lead: Project;
  others: Project[];
  /** Slug of the post that explains the lead project's networking. */
  leadPostSlug?: string;
  leadPostTitle?: string;
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="link inline-flex items-center gap-1 text-sm"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

// Real captures from the running app (provenance in each file's .json sidecar).
const banterShots = [
  {
    src: "/images/banter-chat.webp",
    alt: "Banter chat view: friends list on the left, a one-to-one conversation with images on the right",
    caption: "Chat: rooms, friends and live messages",
    width: 960,
    height: 551,
  },
  {
    src: "/images/banter-call.webp",
    alt: "Banter video call between two participants, with call controls below",
    caption: "Video call over WebRTC (faces covered)",
    width: 960,
    height: 532,
  },
];

export function Work({ lead, others, leadPostSlug, leadPostTitle }: WorkProps) {
  return (
    <Section id="projects" title="Projects">
      <article aria-labelledby="lead-title">
        <div className="grid gap-4 sm:grid-cols-2">
          {banterShots.map((shot) => (
            <figure key={shot.src}>
              <div className="overflow-hidden rounded-lg bg-wash ring-1 ring-line">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1376/790] w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-2 text-xs text-muted">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div>
            <h3
              id="lead-title"
              className="text-2xl font-semibold tracking-[-0.02em] text-ink"
            >
              {lead.title}
            </h3>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-muted">
              {lead.summary ?? lead.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {lead.links.live && (
                <ExternalLink href={lead.links.live}>Live app</ExternalLink>
              )}
              {lead.links.github && (
                <ExternalLink href={lead.links.github}>Code</ExternalLink>
              )}
              {leadPostSlug && (
                <Link to={`/blog/${leadPostSlug}`} className="link text-sm">
                  {leadPostTitle ?? "Read the TURN and STUN write-up"}
                </Link>
              )}
            </div>
          </div>

          {lead.specs && lead.specs.length > 0 && (
            <dl className="divide-y divide-line border-y border-line">
              {lead.specs.map((s) => (
                <div
                  key={s.label}
                  className="grid gap-1 py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
                >
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd>
                    <span className="font-mono text-sm text-ink tabular">
                      {s.value}
                    </span>
                    {s.note && (
                      <span className="mt-0.5 block text-xs text-muted">
                        {s.note}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </article>

      {others.length > 0 && (
        <ul className="mt-16 divide-y divide-line border-y border-line">
          {others.map((p) => (
            <li key={p.id}>
              <article
                aria-labelledby={`${p.id}-title`}
                className="grid gap-5 py-10 lg:grid-cols-[5fr_6fr] lg:gap-10"
              >
                {p.image && (
                  <div className="self-start overflow-hidden rounded-lg bg-wash ring-1 ring-line lg:mt-1">
                    <img
                      src={p.image}
                      alt={p.imageAlt ?? `${p.title} screenshot`}
                      width={1200}
                      height={545}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[11/5] w-full object-cover object-top"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <h3
                    id={`${p.id}-title`}
                    className="text-lg font-semibold tracking-[-0.01em] text-ink"
                  >
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-[64ch] leading-relaxed text-muted">
                    {p.description}
                  </p>
                  {p.highlights && p.highlights.length > 0 && (
                    <ul className="mt-3 max-w-[64ch] list-disc space-y-1.5 pl-4 leading-relaxed text-muted marker:text-faint">
                      {p.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-4 font-mono text-xs text-muted">
                    {p.tags.join(" · ")}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {p.links.live && (
                      <ExternalLink href={p.links.live}>Live app</ExternalLink>
                    )}
                    {p.links.github && (
                      <ExternalLink href={p.links.github}>Code</ExternalLink>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
