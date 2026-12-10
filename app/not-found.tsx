import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section flex min-h-[70vh] items-center">
      <div className="container mx-auto max-w-xl text-center">
        <p className="text-6xl font-bold text-[var(--accent)]">404</p>
        <h1 className="mt-3 text-2xl font-bold">Página no encontrada</h1>
        <p className="mt-3 text-sm text-gray-600">
          La página que buscas no existe o cambió de lugar.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Volver al inicio
          </Link>
          <Link
            href="/#portfolio"
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-gray-300 px-5 text-sm font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Ver portafolio
          </Link>
        </div>
      </div>
    </section>
  );
}
