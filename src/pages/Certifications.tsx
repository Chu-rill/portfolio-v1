import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/nav/Navbar";
import { SkipLink } from "../components/common/SkipLink";
import { Footer } from "../components/footer/Footer";
import { Container } from "../components/common/Container";
import { CertificationList } from "../components/certifications/CertificationsSection";
import { sortCertifications } from "../lib/certifications";
import profileData from "../data/profile.json";
import certificationsData from "../data/certifications.json";
import type { Certification, Profile } from "../types";

const profile = profileData as Profile;
const certifications = sortCertifications(
  certificationsData as Certification[],
);

export function Certifications() {
  const name = profile.name.trim();

  return (
    <>
      <Helmet>
        <title>Certifications - {name}</title>
        <meta
          name="description"
          content={`Certifications and competition results for ${name}, ${profile.role}.`}
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`Certifications - ${name}`} />
        <meta
          property="og:url"
          content={`${window.location.origin}/certifications`}
        />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <SkipLink />
        <Navbar />

        <main id="content" className="flex-1 pb-24 pt-28 sm:pt-36">
          <Container size="lg">
            <div className="grid gap-4 md:grid-cols-[10rem_1fr] md:gap-8">
              <h1 className="text-[15px] font-medium text-ink md:leading-9">
                Certifications
              </h1>
              <p className="max-w-[48ch] text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-3xl">
                Credentials and competitions, each with the original
                certificate.
              </p>
            </div>

            <div className="mt-10">
              {certifications.length > 0 ? (
                <CertificationList certifications={certifications} />
              ) : (
                <p className="border-y border-line py-12 text-ink md:pl-[calc(10rem+2rem)]">
                  No certifications listed yet.
                </p>
              )}
            </div>
          </Container>
        </main>

        <Footer profile={profile} />
      </div>
    </>
  );
}
