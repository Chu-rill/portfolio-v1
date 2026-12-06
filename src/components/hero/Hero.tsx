import { ArrowUpRight } from "lucide-react";
import { Container } from "../common/Container";
import { CopyEmail } from "../common/CopyEmail";
import type { Profile } from "../../types";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <Container size="lg">
        <div className="grid gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
          {profile.image && (
            <img
              src={profile.image}
              alt={`Portrait of ${profile.name}`}
              width={200}
              height={200}
              fetchPriority="high"
              className="rise [--i:0] h-32 w-32 rounded-lg object-cover object-top ring-1 ring-line sm:mt-2 sm:h-48 sm:w-48"
            />
          )}

          <div className="max-w-3xl">
            <h1
              id="hero-title"
              className="rise [--i:1] text-[min(2.5rem,calc(1rem+7vw))] [overflow-wrap:break-word] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-6xl"
            >
              Software developer who builds, ships and runs it.
            </h1>
            <p className="rise [--i:2] mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
              I'm {profile.name}. a full-stack developer in {profile.location} I
              build web apps from database to, UI with TypeScript, React, NestJS
              and PostgreSQL, and I like real-time features like live chat and
              video calls. Outside of class and projects, I run a homelab where
              I self-host my own services with Docker.
            </p>

            <div className="rise [--i:3] mt-8 flex flex-wrap items-center gap-3">
              {profile.resume && (
                <a
                  id="hero-resume"
                  href={profile.resume}
                  target="_blank"
                  rel="noopener"
                  className="btn-primary"
                >
                  Resume (PDF)
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">, opens in a new tab</span>
                </a>
              )}
              <CopyEmail email={profile.email} targetId="hero-email" />
              <a
                id="hero-email"
                href={`mailto:${profile.email}`}
                className="text-sm text-muted [overflow-wrap:anywhere] sm:ml-1 transition-colors hover:text-ink"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
