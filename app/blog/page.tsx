import type { Metadata } from "next";
import PostList from "@/components/blog/PostList";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Haleym Hidalgo Moyetones",
  description:
    "Artículos sobre arquitectura de software, migraciones de sistemas legacy, liderazgo técnico e inteligencia artificial.",
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/blog/rss.xml",
    },
  },
  openGraph: {
    title: "Blog — Haleym Hidalgo Moyetones",
    description:
      "Artículos sobre arquitectura de software, migraciones de sistemas legacy, liderazgo técnico e inteligencia artificial.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="section">
      <div className="container mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Blog
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Notas sobre software, arquitectura y equipos
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
            Escribo sobre lo que aprendo construyendo y liderando sistemas:
            migraciones, decisiones de arquitectura, calidad de código y el uso
            responsable de la inteligencia artificial.
          </p>
          <a
            href="/blog/rss.xml"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            <i className="bi bi-rss" aria-hidden="true" /> Suscribirse por RSS
          </a>
        </header>

        <PostList
          posts={posts}
          emptyMessage="Todavía no hay artículos publicados. Vuelve pronto."
        />
      </div>
    </section>
  );
}
