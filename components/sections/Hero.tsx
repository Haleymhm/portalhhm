"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { profile } from "@/data/profile";

export default function Hero() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const instance = new Typed(ref.current, {
      strings: profile.typedRoles,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000,
    });
    return () => instance.destroy();
  }, []);

  return (
    <section
      id="hero"
      className="section dark relative flex min-h-[100vh] items-end justify-start bg-sidebar text-white"
    >
      <Image
        src={profile.heroBackground}
        alt=""
        aria-hidden
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="container relative z-10 mx-auto px-4 py-24">
        <h1 className="text-4xl font-bold tracking-wide md:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg md:text-xl">
          Soy{" "}
          <span
            ref={ref}
            className="font-semibold text-[var(--accent)]"
          />
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={profile.cvUrl}
            download
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <i className="bi bi-download" aria-hidden="true" />
            Descargar CV
          </a>
          <Link
            href="/#contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
          >
            <i className="bi bi-envelope" aria-hidden="true" />
            Contactar
          </Link>
        </div>
      </div>
    </section>
  );
}
