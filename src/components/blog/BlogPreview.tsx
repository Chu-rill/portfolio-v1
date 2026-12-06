import { Link } from "react-router-dom";
import { Section } from "../common/Section";
import { PostList } from "./PostList";
import type { BlogPost } from "../../types";

// Latest posts on the home page. Renders nothing until there's a published post.
export function BlogPreview({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <Section
      id="writing"
      title="Writing"
      aside={
        <Link to="/blog" className="link">
          All posts
        </Link>
      }
    >
      <PostList posts={posts} />
    </Section>
  );
}
