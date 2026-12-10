import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getServiceBySlug } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const service = getServiceBySlug(slug);
    if (!service) return { title: "Servicio no encontrado" };
    return {
      title: `${service.title} — Servicios`,
      description: service.description,
      alternates: { canonical: `/services/${service.slug}` },
      openGraph: {
        title: service.title,
        description: service.description,
        url: `/services/${service.slug}`,
      },
    };
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== service.slug);

  return (
    <section className="section">
      <div className="container mx-auto max-w-3xl">
        <Link
          href="/#services"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          <i className="bi bi-arrow-left" aria-hidden="true" /> Volver a servicios
        </Link>

        <div className="mt-6 flex items-start gap-4">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded bg-[var(--accent)]/10 text-[var(--accent)]">
            <i className={`bi ${service.icon} text-3xl`} aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-bold md:text-4xl">{service.title}</h1>
        </div>

        <p className="mt-6 text-base leading-7 text-gray-700">
          {service.fullDescription ?? service.description}
        </p>

        <div className="mt-10 rounded border border-gray-200 bg-[var(--section-light)] p-6">
          <h2 className="text-lg font-bold">¿Hablamos de tu proyecto?</h2>
          <p className="mt-2 text-sm text-gray-600">
            Cuéntame qué necesitas y te responderé con una propuesta clara.
          </p>
          <Link
            href="/#contact"
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-sm bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Ir a contacto
          </Link>
        </div>

        <div className="mt-10">
          <h2 className="text-lg font-bold">Otros servicios</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {otherServices.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/services/${other.slug}`}
                  className="flex items-center gap-2 rounded border border-gray-200 bg-white px-4 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <i className={`bi ${other.icon} text-[var(--accent)]`} />
                  {other.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
