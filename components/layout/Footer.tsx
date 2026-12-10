"use client";

import Link from "next/link";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative bg-[var(--section-light)] px-4 py-8 xl:ml-[300px]"
    >
      <div className="container mx-auto text-center">
        <p className="text-sm">
          ©{" "}
          <strong className="px-1 font-bold">
            <Link href="/" className="hover:text-[var(--accent)]">
              {profile.name}
            </Link>
          </strong>{" "}
          <span>Todos los derechos reservados</span>
        </p>
        <div className="mt-3 text-xs text-gray-500">
          Diseñado por{" "}
          <a
            href="https://bootstrapmade.com/"
            className="text-[var(--accent)] hover:underline"
          >
            BootstrapMade
          </a>{" "}
          |{" "}
          <a
            href="https://bootstrapmade.com/tools/"
            className="text-[var(--accent)] hover:underline"
          >
            DevTools
          </a>
        </div>
      </div>
    </footer>
  );
}
