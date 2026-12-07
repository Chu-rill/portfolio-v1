import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/nav/Navbar";
import { SkipLink } from "../components/common/SkipLink";
import { Hero } from "../components/hero/Hero";
import { Work } from "../components/projects/Work";
import { ExperienceSection } from "../components/experience/ExperienceSection";
import { CertificationsSection } from "../components/certifications/CertificationsSection";
import { BlogPreview } from "../components/blog/BlogPreview";
import { Stack } from "../components/tech/Stack";
import { Contact } from "../components/contact/Contact";
import { Footer } from "../components/footer/Footer";
import { scrollToId } from "../lib/scroll";
import { getAllPosts } from "../lib/blog";

// Import data
import profileData from "../data/profile.json";
import projectsData from "../data/projects.json";
import experienceData from "../data/experience.json";
import certificationsData from "../data/certifications.json";

// Import types
import type {
  Profile,
  Project,
  Experience,
  Certification,
} from "../types";

const profile = profileData as Profile;
const projects = projectsData as Project[];
const experiences = experienceData as Experience[];
const certifications = certificationsData as Certification[];
const latestPosts = getAllPosts().slice(0, 3);

// Banter leads; three backend-heavy projects follow (order as listed here).
const lead = projects.find((p) => p.id === "banter")!;
const others = ["recapify", "innkeeperpro", "storynest"]
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is Project => Boolean(p));
const leadPost = getAllPosts().find((p) => p.slug === "webRTC");

export function Home() {
  const { hash } = useLocation();
  // Link previews need an absolute URL and a full-size image.
  const sharePath = profile.shareImage ?? profile.image;
  const shareImage = sharePath
    ? new URL(sharePath, window.location.origin).href
    : undefined;

  // Arriving from another page via /#section: jump to that section once rendered.
  useEffect(() => {
    if (!hash) return;
    const id = hash.substring(1);
    requestAnimationFrame(() => scrollToId(id, "auto"));
  }, [hash]);

  return (
    <>
      <Helmet>
        <title>
          {profile.name} - {profile.role}
        </title>
        <meta name="description" content={profile.tagline} />
        <meta
          name="keywords"
          content={`${profile.name}, ${profile.role}, backend, real-time, NestJS, PostgreSQL, Redis, WebSockets, WebRTC, ${profile.location}`}
        />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content={`${profile.name} - ${profile.role}`}
        />
        <meta property="og:description" content={profile.tagline} />
        <meta
          property="og:url"
          content={typeof window !== "undefined" ? window.location.href : ""}
        />
        {shareImage && <meta property="og:image" content={shareImage} />}

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`${profile.name} - ${profile.role}`}
        />
        <meta name="twitter:description" content={profile.tagline} />
        {shareImage && <meta name="twitter:image" content={shareImage} />}

        {/* Additional SEO */}
        <meta name="author" content={profile.name} />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="EN" />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content="#ffffff"
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content="#0b0c0e"
        />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.role,
            description: profile.bio,
            email: profile.email,
            telephone: profile.phone,
            address: {
              "@type": "PostalAddress",
              addressLocality: profile.location,
            },
            url:
              profile.socials.website ||
              (typeof window !== "undefined" ? window.location.href : ""),
            sameAs: [
              profile.socials.linkedin,
              profile.socials.github,
              profile.socials.x,
            ].filter(Boolean),
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-canvas">
        <SkipLink to="projects" label="Skip to projects" />
        <Navbar />
        <main>
          <Hero profile={profile} />
          <Work
            lead={lead}
            others={others}
            leadPostSlug={leadPost?.slug}
            leadPostTitle={
              leadPost ? "Write-up: TURN and STUN servers in WebRTC" : undefined
            }
          />
          <ExperienceSection experiences={experiences} />
          <CertificationsSection certifications={certifications} />
          <BlogPreview posts={latestPosts} />
          <Stack />
          <Contact profile={profile} />
        </main>
        <Footer profile={profile} />
      </div>
    </>
  );
}
