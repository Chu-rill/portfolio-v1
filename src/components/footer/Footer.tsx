import { Link } from "react-router-dom";
import { Container } from "../common/Container";
import { socialLinks } from "../../lib/socials";
import type { Profile } from "../../types";

export function Footer({ profile }: { profile: Profile }) {
  const socials = socialLinks(profile.socials);

  return (
    <footer>
      <Container size="lg">
        <div className="flex flex-col gap-5 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()}{" "}
            <Link to="/" className="hit transition-colors hover:text-ink">
              {profile.name}
            </Link>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <ul className="flex items-center gap-5">
              <li>
                <Link
                  to="/blog"
                  className="hit transition-colors hover:text-ink"
                >
                  Writing
                </Link>
              </li>
              {profile.resume && (
                <li>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noopener"
                    className="hit transition-colors hover:text-ink"
                  >
                    Resume
                    <span className="sr-only"> (PDF, opens in a new tab)</span>
                  </a>
                </li>
              )}
            </ul>
            {socials.length > 0 && (
              <>
                <span className="h-4 w-px bg-line" aria-hidden="true" />
                <ul aria-label="Elsewhere" className="-mx-2 flex items-center">
                  {socials.map(({ name, url, Icon }) => (
                    <li key={name}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={name}
                        className="grid h-9 w-9 place-items-center rounded-md transition-colors duration-150 hover:bg-hover hover:text-ink"
                      >
                        <Icon className="h-4 w-4" />
                        <span className="sr-only">
                          {name} (opens in a new tab)
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
