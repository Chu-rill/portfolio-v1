# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: recruiters and hiring managers** screening Churchill Daniel for full-time software roles. They usually arrive from a resume, LinkedIn, or an application link, skim fast, and decide in under a minute whether to move him forward. Their job: confirm who he is, what he's built, how much experience he has, and how to contact him or download the resume.

Other visitors (engineers checking depth, blog readers) exist but are secondary; serve them without diluting the recruiter's fast path.

## Product Purpose

A personal portfolio and blog for Churchill Daniel, Software Developer based in Hamilton, ON (~3 years of experience). It exists to win interviews: get a hiring decision-maker from "who is this" to "reach out / download resume" with clear evidence of shipped work.

Success means a recruiter leaves knowing his specialty, has seen at least one strong project, and has a working route to contact (email, contact form, LinkedIn) or the resume PDF.

## Positioning

**Backend and real-time depth.** A backend engineer (NestJS, Node.js, PostgreSQL, Prisma, Redis, Docker) who builds real-time systems (WebSockets, Socket.IO, WebRTC) and also ships complete products end to end. Banter (real-time messaging plus multi-party WebRTC video) is the clearest proof of this claim. Lead with backend and real-time capability, not generic "full-stack developer" framing.

## Operating Context

- Single-page home (`/`) with sections: hero, about, projects, tech/skills, experience, blog preview, contact, footer. Blog index at `/blog` and posts at `/blog/:slug`, rendered from markdown in `src/content/blog/`, with shareable post previews (generated OG images via `vite-plugins/blogPreviews.ts`).
- Content is data-driven from `src/data/*.json` (profile, projects, experience, skills, certifications).
- Visitors land on desktop from applicant-tracking/LinkedIn links and on mobile from social shares; both matter.
- Resume download at `/Resume.pdf`.

## Capabilities and Constraints

- Stack: Vite + React 19 + TypeScript, Tailwind CSS v4, Framer Motion, React Router 7, react-markdown, deployed on Vercel (SPA rewrites in `vercel.json`) with Vercel Analytics.
- Contact is mailto-only today: `ContactForm.tsx` renders no form. EmailJS env vars exist in `.env.local`/`.env.example` but no code uses them. Whether to build a real form is undecided.
- Light and dark themes with a user toggle persisted in localStorage; first visit follows the OS preference (falls back to light). Confirmed 2026-12-06: keep following the OS, with the toggle.
- Motion must respect reduced-motion preferences.
- **Certifications:** `src/data/certifications.json` currently holds placeholder entries (fake credential IDs). Real certifications are expected later; keep the section dormant and never render the placeholder data. Surface it only once real credentials are supplied.

## Brand Commitments

- Name: Churchill Daniel. Role: Software Developer. Handle: Chu-rill / chu_rill.
- Existing logo/mark at `public/images/logo.webp`, profile photo at `public/images/profile2.webp`, favicons in `public/`.
- Socials: GitHub, LinkedIn, X; personal domain churchilldaniel.com.

## Evidence on Hand

- **Projects** (`src/data/projects.json`, images in `public/images/`): Banter, Recapify, InnkeeperPro, StoryNest (featured); Trivio, World Unemployed Friends Day. Each has live and GitHub links. Performance figures in project descriptions (e.g. sub-200ms messaging latency, 50 concurrent video participants) are Churchill's own claims; reuse them as written, don't inflate or add new ones.
- **Experience** (`src/data/experience.json`): Backend Developer at Melcom eX (remote, 2024-07 to 2025-05); Core Team Member, GDG on Campus University of Ilorin (2024-09 to 2025-09); Lead Programmer, FIRST LEGO League Nigeria (2019-2022, runners-up 2021).
- **Writing**: five blog posts (WebRTC TURN/STUN, monolith, Supabase image storage, productivity, hello-world).
- **Resume**: `public/Resume.pdf`.
- **Absent, do not fabricate**: testimonials, client logos, employer endorsements, certifications (until real ones arrive), metrics beyond those in the data files.

## Product Principles

1. **The recruiter's minute is the budget.** Specialty, proof, and contact/resume must be reachable without scrolling hunts or decoding.
2. **Show backend depth, not just screenshots.** Projects earn their place by what they prove about systems, data, and real-time engineering.
3. **Evidence over adjectives.** Every claim traces to a shipped project, a role, a post, or the resume.
4. **Real data only.** Unverified content (placeholder certs, invented metrics) stays off the page.
5. **Fast and accessible is part of the pitch.** A backend/performance engineer's own site must load fast and work for everyone.

## Accessibility & Inclusion

Target WCAG 2.1 AA: keyboard navigation, labelled controls, sufficient contrast in both themes, and reduced-motion support for all animation (including the particle background and cursor effects).
