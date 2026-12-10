"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section flex min-h-[70vh] items-center">
      <div className="container mx-auto max-w-xl text-center">
        <p className="text-6xl font-bold text-[var(--accent)]">Error</p>
        <h1 className="mt-3 text-2xl font-bold">Algo salió mal</h1>
        <p className="mt-3 text-sm text-gray-600">
          No pudimos cargar esta página. Inténtalo de nuevo.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-sm bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Reintentar
        </button>
      </div>
    </section>
  );
}
