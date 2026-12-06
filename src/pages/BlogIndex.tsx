import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "../components/nav/Navbar";
import { SkipLink } from "../components/common/SkipLink";
import { Footer } from "../components/footer/Footer";
import { Container } from "../components/common/Container";
import { PostList } from "../components/blog/PostList";
import { getAllPosts, getAllTags } from "../lib/blog";
import profileData from "../data/profile.json";
import type { Profile } from "../types";

const profile = profileData as Profile;

export function BlogIndex() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTag = searchParams.get("tag");

  const posts = getAllPosts();
  const tags = getAllTags();
  const visiblePosts = activeTag
    ? posts.filter((post) => post.tags.includes(activeTag))
    : posts;

  const selectTag = (tag: string | null) => setSearchParams(tag ? { tag } : {});

  const tagClass = (active: boolean) =>
    `hit rounded-sm text-sm transition-colors ${
      active
        ? "text-ink underline decoration-line-strong underline-offset-4"
        : "text-muted hover:text-ink"
    }`;

  const name = profile.name.trim();

  return (
    <>
      <Helmet>
        <title>Writing - {name}</title>
        <meta
          name="description"
          content={`Articles and notes by ${name}, ${profile.role}.`}
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={`Writing - ${name}`} />
        <meta property="og:url" content={`${window.location.origin}/blog`} />
        <meta
          property="og:image"
          content={`${window.location.origin}/og/blog.png`}
        />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <SkipLink />
        <Navbar />

        <main id="content" className="flex-1 pb-24 pt-28 sm:pt-36">
          <Container size="lg">
            <div className="grid gap-4 md:grid-cols-[10rem_1fr] md:gap-8">
              <h1 className="text-[15px] font-medium text-ink md:leading-9">
                Writing
              </h1>
              <div className="min-w-0">
                <p className="max-w-[48ch] text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-3xl">
                  Notes on what I'm building, learning, and breaking.
                </p>

                {tags.length > 0 && (
                  <div
                    role="group"
                    aria-label="Filter posts by topic"
                    className="mt-8 flex flex-wrap gap-x-4 gap-y-2"
                  >
                    <button
                      type="button"
                      onClick={() => selectTag(null)}
                      aria-pressed={!activeTag}
                      className={tagClass(!activeTag)}
                    >
                      All
                    </button>
                    {tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => selectTag(tag)}
                        aria-pressed={activeTag === tag}
                        className={tagClass(activeTag === tag)}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-10">
              {visiblePosts.length > 0 ? (
                <PostList posts={visiblePosts} showTags />
              ) : (
                <div className="border-y border-line py-12 md:pl-[calc(10rem+2rem)]">
                  <p className="text-ink">
                    {activeTag
                      ? `No posts tagged “${activeTag}” yet.`
                      : "No posts yet."}
                  </p>
                  {activeTag && (
                    <button
                      type="button"
                      onClick={() => selectTag(null)}
                      className="link mt-2 text-sm"
                    >
                      Show all posts
                    </button>
                  )}
                </div>
              )}
            </div>
          </Container>
        </main>

        <Footer profile={profile} />
      </div>
    </>
  );
}
