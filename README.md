# Haleym Hidalgo M

Portafolio personal de **Haleym Hidalgo M** — Refactorizado a **Next.js 16 (App Router)** sobre la base del template iPortfolio de BootstrapMade.

## Stack

- Next.js 16 (App Router, Server Components, Route Handlers)
- React 19, TypeScript
- Tailwind CSS v4 + `bootstrap-icons` (mantiene la cosmética del template original)
- Raleway self-hosted con `next/font/local` (`app/fonts/`): el build no depende de Google Fonts
- Framer Motion (`useInView`, `motion`) para animaciones de entrada y barras de skills
- `swiper/react` para el carrusel de testimonios
- `react-countup` para contadores animados
- `typed.js` para el efecto de tipografía en el Hero
- `react-hook-form` + `zod` para el formulario de contacto
- `resend` para el envío de emails desde el Route Handler
- Blog estático con **MDX en el repo** (`next-mdx-remote/rsc`, `gray-matter`, `remark-gfm`, `rehype-slug`) y `@tailwindcss/typography`

## Estructura

```
app/
├── layout.tsx              # Root layout: fonts, metadata, Header/Footer
├── page.tsx                # Landing con todas las secciones
├── globals.css             # Tailwind + tokens de tema (CSS variables)
├── portfolio/[slug]/       # Rutas SSG de detalle por proyecto
├── services/[slug]/        # Rutas SSG de detalle por servicio
├── blog/                   # Listado, detalle SSG y RSS del blog
│   ├── page.tsx
│   ├── [slug]/page.tsx
│   └── rss.xml/route.ts
└── api/contact/route.ts    # POST endpoint (Resend + zod)

components/
├── blog/                   # PostCard, PostList y componentes MDX
├── layout/                 # Header, Footer, ScrollTop, Preloader
└── sections/               # Hero, About, Stats, Skills, Resume, Portfolio, Services, Blog, Testimonials, Contact

content/blog/               # Posts en MDX (frontmatter validado con zod)
data/                       # Contenido tipado (profile, navigation, skills, resume, projects, services, testimonials, stats)
lib/                        # schemas (zod), cliente Resend, capa de datos del blog
public/img/                 # assets migrados desde /assets/img del template original
public/img/blog/            # portadas de los artículos
```

## Comandos

```bash
pnpm install
cp .env.example .env.local  # editar con RESEND_API_KEY y CONTACT_TO_EMAIL
pnpm dev                    # desarrollo
pnpm build                  # build de producción (genera 29 rutas estáticas)
pnpm start                  # servir build
pnpm lint                   # ESLint
```

## Variables de entorno

| Variable              | Descripción                                          |
| --------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`| URL pública del sitio (canonical, sitemap, robots, JSON-LD). |
| `RESEND_API_KEY`      | API key de [Resend](https://resend.com).             |
| `CONTACT_TO_EMAIL`    | Email destino de los mensajes. Por defecto `haleymhm@gmail.com`. |
| `CONTACT_FROM_EMAIL`  | Remitente verificado en Resend. Para tests: `onboarding@resend.dev`. |

> En entorno de **desarrollo**, si `RESEND_API_KEY` no está definida, el Route Handler responde `200 { ok: true, devMode: true }` y sólo registra el payload por consola.

## Blog

Los artículos viven en `content/blog/*.mdx`. El nombre del archivo es el slug de
la URL (`/blog/<slug>`) y el frontmatter se valida con zod en build:

```yaml
---
title: "Título del artículo"
description: "Resumen para listados, SEO y RSS."
date: "2026-12-08"          # YYYY-MM-DD
updated: "2026-12-10"       # opcional
tags: ["laravel", "php"]
cover: "/img/blog/mi-post/cover.svg"   # opcional
coverAlt: "Descripción de la portada"
draft: false                # true = solo visible en desarrollo
---
```

- El listado `/blog`, el teaser de la home, el sitemap y el RSS se generan en
  build. Un post con `draft: true` queda fuera de producción.
- Los posts usan GFM (tablas, listas de tareas) y `rehype-slug` para anclas.
- Para publicar: crear el `.mdx` (y su portada si aplica), verificar con
  `pnpm build` y desplegar. No hay CMS ni base de datos.

## Portafolio

Los proyectos viven en `data/projects.ts` y se agrupan por categoría:
**Aplicaciones**, **Productos**, **Migraciones** y **Portales**. Cada ficha
puede incluir stack (`tech`), demo (`details.projectUrl`), repositorio
(`details.repoUrl`), enlaces extra (`details.links`) y bullets de valor
(`details.highlights`).

Los productos propios (**Extracto**, **CRM Minimalista** y **VeteriApp**)
tienen ficha completa en `/portfolio/<slug>`, con demo y código enlazados.
Las imágenes están en `public/img/portfolio/` (1200×900).

## Notas

- Las plantillas HTML estáticas `portfolio-details.html`, `service-details.html` y `starter-page.html` del template original quedan **fuera de este nuevo proyecto** (se reemplazan por `/portfolio/[slug]` y `/services/[slug]`).
- El contenido del sitio está basado en el perfil real de LinkedIn de Haleym (extraído en `linkedin-profile.md`): About, Resume, Skills, Stats, Portfolio, Services y Testimonials usan datos reales. Los porcentajes de Skills son estimaciones y las imágenes de Portfolio/Testimonials son placeholders del template — reemplazar cuando haya assets propios.
- El sidebar fijo de Header se muestra en `xl:` (≥1280px). En móvil es un drawer que se activa con el botón toggle.

copyright 2026 Haleym Hidalgo M
