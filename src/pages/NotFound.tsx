import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/nav/Navbar";
import { SkipLink } from "../components/common/SkipLink";
import { Footer } from "../components/footer/Footer";
import { Container } from "../components/common/Container";
import profileData from "../data/profile.json";
import type { Profile } from "../types";

const profile = profileData as Profile;

export function NotFound() {
  const navigate = useNavigate();
  // Only offer "Go back" when there's somewhere in this site to go back to.
  const canGoBack = window.history.state?.idx > 0;

  return (
    <>
      <Helmet>
        <title>Page not found - {profile.name.trim()}</title>
        <meta
          name="description"
          content="The page you're looking for doesn't exist."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <SkipLink />
        <Navbar />
        <main id="content" className="flex flex-1 items-center pb-24 pt-28">
          <Container size="lg">
            <div className="grid gap-4 md:grid-cols-[10rem_1fr] md:gap-8">
              <p className="order-last font-mono text-[13px] leading-6 text-muted md:order-none md:leading-[3.25rem]">
                Error 404
              </p>
              <div>
                <h1 className="text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-5xl">
                  Page not found
                </h1>
                <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted">
                  The page you're looking for doesn't exist or has been moved.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/" className="btn-primary">
                    Go to the home page
                  </Link>
                  <Link to="/blog" className="btn-secondary">
                    Read the writing
                  </Link>
                  {canGoBack && (
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      className="btn-secondary"
                    >
                      Go back
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </main>
        <Footer profile={profile} />
      </div>
    </>
  );
}
