import { Link } from "react-router-dom";
import { formatShortDate } from "../../lib/blog";
import type { BlogPost } from "../../types";

/**
 * Posts as ledger rows: mono date in the label column, title and description in
 * the content column. Shared by the home page and the writing index.
 */
export function PostList({ posts, showTags = false }: { posts: BlogPost[]; showTags?: boolean }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            to={`/blog/${post.slug}`}
            className="group -mx-3 grid gap-1 rounded-md px-3 py-5 transition-colors duration-150 hover:bg-hover sm:grid-cols-[10rem_1fr] sm:gap-8"
          >
            <time
              dateTime={post.date}
              className="font-mono text-[13px] leading-6 text-muted tabular"
            >
              {formatShortDate(post.date)}
            </time>
            <span className="min-w-0">
              <span className="block font-medium leading-6 text-ink transition-colors duration-150 group-hover:text-accent">
                {post.title}
                {post.draft && (
                  <span className="ml-2 font-mono text-xs font-normal text-muted">Draft</span>
                )}
              </span>
              {post.description && (
                <span className="mt-1 block max-w-[64ch] leading-relaxed text-muted">
                  {post.description}
                </span>
              )}
              {showTags && post.tags.length > 0 && (
                <span className="mt-2 block font-mono text-xs text-muted">
                  {post.tags.join(" · ")}
                </span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
