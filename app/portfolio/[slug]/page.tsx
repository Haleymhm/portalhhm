import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  portfolio,
  portfolioCategories,
  getProjectBySlug,
} from "@/data/projects";

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const project = getProjectBySlug(slug);
    if (!project) return { title: "Proyecto no encontrado" };
    return {
      title: `${project.title} — Portafolio`,
      description: project.description,
      alternates: { canonical: `/portfolio/${project.slug}` },
      openGraph: {
        title: project.title,
        description: project.description,
        url: `/portfolio/${project.slug}`,
        images: [
          {
            url: project.image,
            width: 1024,
            height: 768,
            alt: project.title,
          },
        ],
      },
    };
  });
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const categoryLabel = portfolioCategories.find(
    (c) => c.id === project.category,
  )?.label;

  const facts = [
    { label: "Cliente", value: project.details?.client },
    { label: "Periodo", value: project.details?.projectDate },
  ].filter((fact): fact is { label: string; value: string } =>
    Boolean(fact.value),
  );

  const index = portfolio.findIndex((p) => p.slug === project.slug);
  const previous =
    portfolio[(index - 1 + portfolio.length) % portfolio.length];
  const next = portfolio[(index + 1) % portfolio.length];

  return (
    <section className="section">
      <div className="container mx-auto max-w-4xl">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          <i className="bi bi-arrow-left" aria-hidden="true" /> Volver al portafolio
        </Link>

        <span className="mt-6 block text-xs uppercase tracking-wider text-[var(--accent)]">
          {categoryLabel}
        </span>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-gray-600">
          {project.description}
        </p>

        {facts.length > 0 && (
          <dl className="mt-6 grid gap-4 rounded border border-gray-200 bg-white p-5 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[10px] uppercase tracking-wider text-gray-400">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded shadow">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 896px, 100vw"
            priority
            className="object-cover"
          />
        </div>

        {project.details?.fullDescription && (
          <div className="mt-8">
            <h2 className="text-xl font-bold">El proyecto</h2>
            <p className="mt-3 text-sm leading-6 text-gray-700">
              {project.details.fullDescription}
            </p>
          </div>
        )}

        {project.details?.projectUrl && (
          <a
            href={project.details.projectUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-sm bg-[var(--accent)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Ver proyecto <i className="bi bi-box-arrow-up-right ml-2" />
          </a>
        )}

        <nav
          aria-label="Más proyectos"
          className="mt-10 grid gap-3 border-t border-gray-200 pt-6 sm:grid-cols-2"
        >
          <Link
            href={`/portfolio/${previous.slug}`}
            className="rounded border border-gray-200 bg-white p-4 transition-colors hover:border-[var(--accent)]"
          >
            <span className="text-[10px] uppercase tracking-wider text-gray-400">
              Proyecto anterior
            </span>
            <span className="mt-1 block text-sm font-semibold">
              {previous.title}
            </span>
          </Link>
          <Link
            href={`/portfolio/${next.slug}`}
            className="rounded border border-gray-200 bg-white p-4 text-right transition-colors hover:border-[var(--accent)]"
          >
            <span className="text-[10px] uppercase tracking-wider text-gray-400">
              Proyecto siguiente
            </span>
            <span className="mt-1 block text-sm font-semibold">
              {next.title}
            </span>
          </Link>
        </nav>

        <div className="mt-8 text-center">
          <Link
            href="/#contact"
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            ¿Tienes un proyecto similar? Hablemos
          </Link>
        </div>
      </div>
    </section>
  );
}
