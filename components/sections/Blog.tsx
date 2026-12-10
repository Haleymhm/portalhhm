import Link from "next/link";
import PostList from "@/components/blog/PostList";
import { getLatestPosts } from "@/lib/blog";

export default function Blog() {
  const posts = getLatestPosts(3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="section light">
      <div className="container section-title mx-auto">
        <h2>Blog</h2>
        <p>
          Notas sobre arquitectura, migraciones, liderazgo técnico e
          inteligencia artificial.
        </p>
      </div>

      <div className="container mx-auto max-w-6xl">
        <PostList posts={posts} />

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-gray-300 bg-white px-5 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Ver todos los artículos
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
