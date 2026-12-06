import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "../components/nav/Navbar";
import { SkipLink } from "../components/common/SkipLink";
import { Footer } from "../components/footer/Footer";
import { Container } from "../components/common/Container";
import { ScrollToTop } from "../components/common/ScrollToTop";
import { CodeBlock } from "../components/blog/CodeBlock";
import { ShareButton } from "../components/blog/ShareButton";
import { formatPostDate, getAllPosts, getPostBySlug } from "../lib/blog";
import { previewImagePath } from "../lib/parsePost";
import { NotFound } from "./NotFound";
import profileData from "../data/profile.json";
import type { Profile } from "../types";

const profile = profileData as Profile;

export function BlogPost() {
  const { slug = "" } = useParams();
  const post = getPostBySlug(slug);

  // Client-side navigation keeps the old scroll position; start each post at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) return <NotFound />;

  // Posts are sorted newest first.
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === post.slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];

  const author = profile.name.trim();
  const url = `${window.location.origin}/blog/${post.slug}`;
  const image = new URL(previewImagePath(post), window.location.origin).href;

  return (
    <>
      <Helmet>
        <title>
          {post.title} - {author}
        </title>
        <meta name="description" content={post.description} />
        <meta name="author" content={author} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta name="twitter:image" content={image} />
        <meta property="article:published_time" content={post.date} />
        {post.tags.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            author: { "@type": "Person", name: author },
            keywords: post.tags.join(", "),
          })}
        </script>
      </Helmet>

      <div className="flex min-h-screen flex-col">
        <SkipLink />
        <Navbar />

        <main id="content" className="flex-1 pb-24 pt-28 sm:pt-32">
          <Container size="read">
            <Link
              to="/blog"
              className="hit inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All posts
            </Link>

            <article className="mt-8">
              <header className="mb-10 border-b border-line pb-8">
                <h1 className="text-3xl font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-4xl">
                  {post.title}
                </h1>
                {post.description && (
                  <p className="mt-4 text-lg leading-relaxed text-muted">
                    {post.description}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                  <p className="font-mono text-[13px] text-muted tabular">
                    <time dateTime={post.date}>
                      {formatPostDate(post.date)}
                    </time>
                    <span aria-hidden="true"> · </span>
                    {post.readingTime} min read
                  </p>
                  <ShareButton post={post} />
                </div>
                {post.tags.length > 0 && (
                  <ul
                    aria-label="Topics"
                    className="mt-4 flex flex-wrap gap-x-4 gap-y-1"
                  >
                    {post.tags.map((tag) => (
                      <li key={tag}>
                        <Link
                          to={`/blog?tag=${encodeURIComponent(tag)}`}
                          className="hit font-mono text-xs text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                        >
                          {tag}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {post.cover && (
                  <img
                    src={post.cover}
                    alt={post.coverAlt ?? ""}
                    width={post.coverWidth}
                    height={post.coverHeight}
                    // Natural size up to the column width: small covers stay sharp instead of upscaling.
                    className="mt-8 h-auto max-w-full rounded-lg ring-1 ring-line"
                  />
                )}
              </header>

              <div className="prose prose-lg prose-site max-w-none prose-headings:scroll-mt-24 prose-pre:bg-transparent prose-pre:p-0">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    // External links open in a new tab; internal ones stay in the SPA.
                    a: ({ href = "", children, ...props }) =>
                      href.startsWith("/") ? (
                        <Link to={href}>{children}</Link>
                      ) : (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          {...props}
                        >
                          {children}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ),
                    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>

              <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
                <p className="text-ink">Enjoyed this post? Pass it on.</p>
                <ShareButton post={post} openUpward label="Share this post" />
              </div>
            </article>

            {(newer || older) && (
              <nav
                aria-label="More posts"
                className="mt-10 grid gap-6 sm:grid-cols-2"
              >
                {older ? (
                  <Link to={`/blog/${older.slug}`} className="group -m-3 rounded-md p-3 transition-colors duration-150 hover:bg-hover">
                    <span className="flex items-center gap-1 text-sm text-muted">
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />{" "}
                      Older
                    </span>
                    <span className="mt-1 block font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                      {older.title}
                    </span>
                  </Link>
                ) : (
                  <span />
                )}
                {newer && (
                  <Link
                    to={`/blog/${newer.slug}`}
                    className="group -m-3 rounded-md p-3 transition-colors duration-150 hover:bg-hover sm:text-right"
                  >
                    <span className="flex items-center gap-1 text-sm text-muted sm:justify-end">
                      Newer{" "}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block font-medium text-ink transition-colors duration-150 group-hover:text-accent">
                      {newer.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </Container>
        </main>

        <Footer profile={profile} />
        <ScrollToTop />
      </div>
    </>
  );
}
