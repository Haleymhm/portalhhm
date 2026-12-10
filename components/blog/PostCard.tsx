import Image from "next/image";
import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/blog";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/9] overflow-hidden">
        {post.cover ? (
          <Image
            src={post.cover}
            alt={post.coverAlt ?? ""}
            fill
            unoptimized={post.cover.endsWith(".svg")}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--sidebar-dark)] via-[#0b2239] to-[var(--accent)] text-white/80">
            <i className="bi bi-journal-text text-5xl" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-wider text-gray-400">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime} min de lectura</span>
        </div>

        <h3 className="mb-3 text-base font-bold leading-snug text-[var(--foreground)]">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {post.title}
          </Link>
        </h3>

        <p className="text-sm leading-6 text-gray-500">{post.description}</p>

        {post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-[var(--section-light)] px-2.5 py-1 text-[11px] font-medium text-gray-600"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[var(--accent)]">
          Leer artículo <i className="bi bi-arrow-right" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
