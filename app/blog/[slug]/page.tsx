import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { mdxComponents } from "@/components/blog/mdx-components";
import { profile } from "@/data/profile";
import {
  absoluteUrl,
  buildPostMetadata,
  formatDate,
  getAllPosts,
  getAdjacentPosts,
  getPostBySlug,
} from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Artículo no encontrado" };
  return buildPostMetadata(post);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { newer, older } = getAdjacentPosts(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "es-CL",
    keywords: post.tags.join(", "),
    author: {
      "@type": "Person",
      name: profile.name,
      url: siteUrl,
    },
    publisher: {
      "@type": "Person",
      name: profile.name,
      url: siteUrl,
    },
    image: post.cover
      ? absoluteUrl(post.cover)
      : absoluteUrl(profile.profileImage),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${post.slug}`),
    },
  };

  return (
    <article className="section">
      <div className="container mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          <i className="bi bi-arrow-left" aria-hidden="true" /> Volver al blog
        </Link>

        <header className="mt-6">
          {post.tags.length > 0 && (
            <ul className="mb-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-[var(--section-light)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gray-600"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <h1 className="text-3xl font-bold leading-tight md:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-base leading-7 text-gray-600">
            {post.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-gray-400">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime} min de lectura</span>
            {post.updated && (
              <>
                <span aria-hidden="true">·</span>
                <span>Actualizado el {formatDate(post.updated)}</span>
              </>
            )}
          </div>
        </header>

        {post.cover && (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded border border-gray-200 bg-[var(--section-light)]">
            <Image
              src={post.cover}
              alt={post.coverAlt ?? post.title}
              fill
              priority
              unoptimized={post.cover.endsWith(".svg")}
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div className="prose prose-slate mt-10 max-w-none prose-headings:font-bold prose-headings:scroll-mt-24 prose-p:leading-7 prose-a:text-[var(--accent)] hover:prose-a:underline prose-pre:bg-[#040b14] prose-pre:text-gray-100 prose-img:rounded prose-img:border prose-img:border-gray-200">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug],
              },
            }}
          />
        </div>

        <div className="mt-12 flex flex-wrap gap-2 border-t border-gray-200 pt-8">
          <span className="text-sm font-semibold text-gray-500">Temas:</span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--section-light)] px-3 py-1 text-xs font-medium text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {(older || newer) && (
          <nav
            aria-label="Otros artículos"
            className="mt-10 grid gap-4 sm:grid-cols-2"
          >
            {older ? (
              <Link
                href={`/blog/${older.slug}`}
                className="group rounded border border-gray-200 bg-white p-5 transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                  <i className="bi bi-arrow-left" aria-hidden="true" /> Anterior
                </span>
                <span className="mt-2 block text-sm font-bold group-hover:text-[var(--accent)]">
                  {older.title}
                </span>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}

            {newer && (
              <Link
                href={`/blog/${newer.slug}`}
                className="group rounded border border-gray-200 bg-white p-5 text-right transition-colors hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="flex items-center justify-end gap-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                  Siguiente <i className="bi bi-arrow-right" aria-hidden="true" />
                </span>
                <span className="mt-2 block text-sm font-bold group-hover:text-[var(--accent)]">
                  {newer.title}
                </span>
              </Link>
            )}
          </nav>
        )}

        <div className="mt-10 rounded border border-gray-200 bg-[var(--section-light)] p-6">
          <h2 className="text-lg font-bold">¿Trabajamos juntos?</h2>
          <p className="mt-2 text-sm text-gray-600">
            Si tienes un proyecto, una migración pendiente o un equipo que
            necesita orden técnico, conversemos.
          </p>
          <Link
            href="/#contact"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-sm bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Ir a contacto
          </Link>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </div>
    </article>
  );
}
