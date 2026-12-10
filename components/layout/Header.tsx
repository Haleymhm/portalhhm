"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { navigation } from "@/data/navigation";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#hero");
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = navigation
      .map((n) => n.href)
      .filter((h) => h.startsWith("#") && h !== "#");
    const sections = ids
      .map((id) => document.querySelector(id))
      .filter(Boolean) as HTMLElement[];
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive("#" + visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  // Cierra con Escape y bloquea el scroll de fondo mientras el drawer está abierto.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // En desktop el drawer no existe; evita que quede "abierto" al redimensionar.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Cerrar menú"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 cursor-default bg-black/50 xl:hidden"
        />
      )}

      <header
        id="header"
        className={`fixed inset-y-0 left-0 z-50 flex w-full max-w-[300px] flex-col bg-sidebar text-white transition-transform duration-300 ease-out xl:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="navmenu"
          onClick={() => setOpen((v) => !v)}
          className="xl:hidden absolute right-[-42px] top-3 z-50 flex h-10 w-10 items-center justify-center bg-[var(--accent)] text-white"
        >
          <i className={`bi ${open ? "bi-x" : "bi-list"} text-2xl`} />
        </button>

        <div className="mt-12 flex justify-center">
          <Image
            src={profile.profileImage}
            alt={profile.name}
            width={128}
            height={128}
            sizes="128px"
            priority
            className="h-32 w-32 rounded-full object-cover ring-4 ring-white/10"
          />
        </div>

        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center justify-center py-4 text-center"
        >
          <span className="block text-2xl font-bold tracking-wide">
            {profile.name}
          </span>
        </Link>

        <div className="my-3 flex justify-center gap-3 text-center">
          {profile.social.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sidebar-text hover:text-white transition-colors"
              aria-label={s.name}
            >
              <i className={`bi ${s.icon} text-xl`} />
            </a>
          ))}
        </div>

        <nav
          id="navmenu"
          aria-label="Navegación principal"
          className="mt-2 w-full overflow-y-auto px-3"
        >
          <ul className="space-y-1">
            {navigation.map((item) => (
              <NavLink
                key={item.label}
                item={item}
                active={active}
                pathname={pathname}
                onSelect={() => setOpen(false)}
              />
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}

function NavLink({
  item,
  active,
  pathname,
  onSelect,
}: {
  item: import("@/data/navigation").NavItem;
  active: string;
  pathname: string;
  onSelect: () => void;
}) {
  const [childOpen, setChildOpen] = useState(false);
  const isHashLink = item.href.startsWith("#");
  const isActive = isHashLink
    ? pathname === "/" && active === item.href && item.href !== "#"
    : pathname === item.href || pathname.startsWith(`${item.href}/`);
  const hasChildren = !!item.children?.length;

  const handleClick = (e: React.MouseEvent) => {
    if (hasChildren) {
      e.preventDefault();
      setChildOpen((v) => !v);
      return;
    }
    onSelect();
  };

  const linkClass = `flex items-center gap-3 rounded px-3 py-2 text-sm text-sidebar-text transition-colors hover:text-white hover:bg-white/5 ${
    isActive && !hasChildren ? "text-white bg-white/5" : ""
  }`;

  const resolvedHref = item.href.startsWith("#") ? `/${item.href}` : item.href;

  return (
    <li>
      <Link
        href={resolvedHref}
        onClick={handleClick}
        aria-current={isActive && !hasChildren ? "location" : undefined}
        className={linkClass}
      >
        {item.icon && <i className={`bi ${item.icon}`} />}
        <span>{item.label}</span>
        {hasChildren && (
          <i
            className={`bi bi-chevron-down ml-auto transition-transform ${
              childOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </Link>
      {hasChildren && childOpen && (
        <ul className="ml-4 mt-1 space-y-1 border-l border-white/10 pl-3">
          {item.children!.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                onClick={onSelect}
                className="block rounded px-3 py-2 text-sm text-sidebar-text hover:text-white"
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
