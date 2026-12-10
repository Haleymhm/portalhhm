"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import {
  portfolio,
  portfolioCategories,
  type PortfolioCategory,
} from "@/data/projects";

type Filter = PortfolioCategory | "all";

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all");

  const items =
    filter === "all" ? portfolio : portfolio.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="section light">
      <div className="container section-title mx-auto">
        <h2>Portafolio</h2>
        <p>
          Productos propios y proyectos reales en sectores público y privado:
          aplicaciones, migraciones y portales.
        </p>
      </div>

      <div className="container mx-auto">
        <ul className="mb-8 flex flex-wrap justify-center gap-2">
          {portfolioCategories.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => setFilter(c.id)}
                aria-pressed={filter === c.id}
                className={`cursor-pointer rounded-full px-4 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  filter === c.id
                    ? "bg-[var(--accent)] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <article
              key={p.slug}
              className="group flex h-full flex-col overflow-hidden rounded border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="mb-2 text-[10px] uppercase tracking-wider text-gray-400">
                  {portfolioCategories.find((c) => c.id === p.category)?.label}
                </span>
                <h3 className="mb-3 text-sm font-bold text-[var(--foreground)]">
                  {p.title}
                </h3>
                <p className="text-xs leading-5 text-gray-500">
                  {p.description}
                </p>

                {p.tech && p.tech.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 3).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-[10px] font-medium text-gray-500"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <Link
                    href={`/portfolio/${p.slug}`}
                    className="inline-flex min-h-11 items-center justify-center rounded-sm border border-gray-200 bg-white px-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] active:bg-gray-50"
                  >
                    Visitar
                  </Link>
                  <a
                    href={p.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ampliar imagen de ${p.title}`}
                    className="inline-flex min-h-11 items-center justify-center rounded-sm border border-gray-200 bg-white px-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] active:bg-gray-50"
                  >
                    Imagen
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
