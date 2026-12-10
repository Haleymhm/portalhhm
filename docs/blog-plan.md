# Plan — Blog del portafolio (MDX estático)

> Estado: **aprobado, pendiente de implementación**.
> Fecha: diciembre 2026.
> Alcance: blog propio dentro de `portalhhm` sin CMS externo.

## 1. Objetivo y decisiones

Añadir una sección de blog al portafolio para publicar artículos técnicos (arquitectura, migraciones, IA, liderazgo técnico) con SEO completo y sin infraestructura extra.

Decisiones cerradas con el usuario:

| Tema | Decisión |
| --- | --- |
| Formato | **MDX en el repo** (`content/blog/*.mdx`), renderizado en build (SSG) |
| Render | `next-mdx-remote/rsc` + `remark-gfm` + `rehype-slug` |
| Integración en la home | **Teaser con los 3 últimos posts** + enlace a `/blog` |
| Alcance v1 | **Base completa**: listado, detalle, nav, sitemap, RSS, JSON-LD, estilos, borradores |
| Idioma | **Solo español** |
| Deploy | Vercel; cada push a `develop` republica. Sin runtime nuevo |

Fuera de alcance v1: tags como rutas propias, búsqueda, comentarios, panel de edición, i18n, OG image generada por post.

## 2. Dependencias

```bash
pnpm add gray-matter next-mdx-remote remark-gfm rehype-slug
pnpm add -D @tailwindcss/typography
```

Opcional (resaltado de código en build, sin JS al cliente): `rehype-pretty-code` + `shiki`.

**Riesgo:** `next-mdx-remote` es la pieza con más riesgo de compatibilidad con Next 16 / React 19.
**Plan B:** renderizar con `@mdx-js/mdx` (`compile` + `run`) directamente; cambia solo el renderer, no la capa de datos ni las rutas.

## 3. Estructura de archivos

```
content/blog/
├── migracion-oracle-postgresql.mdx
├── code-review-que-suma.mdx
└── arquitectura-limpia-laravel.mdx

lib/
└── blog.ts                     # lectura, validación y orden

components/blog/
├── PostCard.tsx                # tarjeta reutilizable
├── PostList.tsx                # grid de tarjetas
└── mdx-components.tsx          # estilos de elementos MDX

components/sections/
└── Blog.tsx                    # teaser de 3 posts para la home

app/blog/
├── page.tsx                    # listado
├── [slug]/page.tsx             # detalle SSG
└── rss.xml/route.ts            # feed RSS 2.0

app/sitemap.ts                  # + entradas de blog
app/layout.tsx                  # + alternates RSS
app/globals.css                 # + plugin typography y ajustes .prose
data/navigation.ts              # + ítem Blog
components/layout/Header.tsx    # active state para rutas reales
components/sections/...         # home: insertar <Blog /> antes de Testimonials
public/img/blog/<slug>/         # portadas 1200x630
```

## 4. Modelo de contenido

Frontmatter (validado con **zod**, ya instalado):

```yaml
title: "Migrar Oracle a PostgreSQL sin caídas"
description: "Qué aprendí liderando una migración crítica con ventana cero."
date: "2026-12-01"
updated: "2026-12-05"            # opcional
tags: [postgresql, arquitectura]
cover: "/img/blog/oracle-postgresql/cover.jpg"   # opcional
coverAlt: "Diagrama de la migración"
draft: false
```

Reglas:

- `date` en ISO `YYYY-MM-DD`; se formatea con `Intl` en `es-CL`.
- `draft: true` visible en `dev`, **excluido** cuando `NODE_ENV === "production"`.
- `slug` = nombre del archivo sin extensión.
- Tiempo de lectura calculado (palabras / 200).
- Un post sin `description` o `title` rompe el build: es intencional.

## 5. Capa de datos — `lib/blog.ts`

- `import "server-only"` para evitar uso accidental en cliente.
- Lectura con `node:fs` desde `path.join(process.cwd(), "content/blog")`.
- Parseo con `gray-matter` + esquema zod.
- API exportada:

```ts
export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  draft: boolean;
  readingTime: number;
}

export interface Post extends PostMeta {
  content: string;
}

getAllPosts(): PostMeta[]                 // publicados, fecha desc
getPostBySlug(slug: string): Post | null
getLatestPosts(n: number): PostMeta[]
getRelatedPosts(post: PostMeta, n: number): PostMeta[]  // por tags compartidos
formatDate(iso: string): string           // es-CL
```

## 6. Rutas

### `/blog` — listado

- `components/sections/...` no aplica: página propia con `<section className="section">`.
- Encabezado tipo `.section-title`: "Blog" + subtítulo.
- `PostList` con los posts publicados.
- Paginación estática solo si supera 6 posts; mientras tanto, todos.
- `metadata`: title `"Blog — Haleym Hidalgo Moyetones"`, description, canonical `/blog`.

### `/blog/[slug]` — detalle

- `export function generateStaticParams()` desde `getAllPosts()`.
- `generateMetadata` con título, description, canonical, OG `type: "article"` (`publishedTime`, `authors`, `tags`) y Twitter.
- `notFound()` si el slug no existe o es draft en producción.
- Contenido:
  1. Enlace "Volver al blog".
  2. `h1`, fecha + tiempo de lectura + tags.
  3. Portada opcional con `next/image` (`fill` en `aspect-[16/9]`).
  4. Cuerpo: `<MDXRemote source={post.content} components={mdxComponents} />` dentro de `prose prose-slate max-w-none`.
  5. Anterior / siguiente.
  6. CTA a contacto (`/#contact`).
- JSON-LD `BlogPosting`: `headline`, `description`, `datePublished`, `dateModified`, `author`, `image`, `mainEntityOfPage`, `keywords`.

### `/rss.xml`

- `app/blog/rss.xml/route.ts` con `export const dynamic = "force-static"`.
- RSS 2.0: `title`, `link`, `description`, `language: es-cl`, items con `title`, `link`, `guid`, `pubDate`, `description` (excerpt).
- `Content-Type: application/rss+xml; charset=utf-8`.
- **Atención:** `app/blog/rss.xml/route.ts` convive con `app/blog/[slug]/page.tsx`; Next resuelve la ruta estática antes que el dinámico.

### `sitemap.ts`

Añadir:

```ts
...posts.map((post) => ({
  url: `${siteUrl}/blog/${post.slug}`,
  lastModified: new Date(post.updated ?? post.date),
  changeFrequency: "monthly",
  priority: 0.6,
}))
```

Y la URL `${siteUrl}/blog` con prioridad 0.8.

## 7. Navegación

- `data/navigation.ts`: `{ href: "/blog", label: "Blog", icon: "bi-journal-text" }` al final (antes de Contacto o después; decidir al implementar).
- `Header.tsx`: usar `usePathname()`.
  - Anclas `#…`: comportamiento actual (observer de secciones), activas solo en `/`.
  - Rutas reales: activo si `pathname === href` o `pathname.startsWith(href + "/")`.
- `resolvedHref` ya funciona para rutas absolutas; no requiere cambios en `NavLink` salvo pasar el pathname.
- Los enlaces del sidebar desde `/blog` a `/#about` etc. ya apuntan a la home.

## 8. Componentes

### `PostCard`

- Portada (si existe) en `aspect-[16/9]`, `next/image` con `sizes`.
- Fecha + tiempo de lectura, título, extracto, tags.
- Mismo lenguaje visual que Portfolio: `rounded border border-gray-200 bg-white shadow-sm`, hover `-translate-y-0.5`, `focus-visible:outline`.
- Enlace principal con stretched-link controlado (`after:absolute after:inset-0`) para no anidar enlaces.

### `PostList`

- `grid gap-6 sm:grid-cols-2 lg:grid-cols-3`.
- Acepta `posts: PostMeta[]` y `emptyMessage`.

### `mdx-components.tsx`

- `h2`/`h3`: anclas con `id` (de `rehype-slug`) y scroll margin.
- `a`: externos con `target="_blank"` + `rel="noopener noreferrer"`; internos normales.
- `img`: `next/image`, requiere `alt`; si falta, alertar en desarrollo.
- `pre`/`code`: fondo `--section-light`, scroll horizontal.
- `blockquote`, `table`, `hr`: estilos acordes al tema.

### `components/sections/Blog.tsx`

- `<section id="blog" className="section light">`.
- Título "Blog" + subtítulo.
- `getLatestPosts(3)` y `PostList`.
- Botón "Ver todos los artículos" → `/blog`.
- En la home, entre **Services** y **Testimonials**.
- Si no hay posts publicados, no renderizar la sección (evita hueco en el lanzamiento).

## 9. Estilos

En `app/globals.css`:

```css
@plugin "@tailwindcss/typography";
```

Ajustes de `.prose` con tokens existentes:

- `a` → `color: var(--accent)`.
- `code` → fondo `var(--section-light)`.
- `h2/h3` → `scroll-margin-top` para anclas.
- Mantener `font-family` Raleway (heredada del body).

## 10. Contenido inicial

Publicar **2–3 posts reales** al lanzar. Ideas alineadas con el perfil:

1. "Migrar Oracle a PostgreSQL sin caídas" — migración, ventanas, rollback.
2. "Code review que suma" — liderazgo técnico y estándares.
3. "Arquitectura limpia en Laravel" — capas, casos de uso, testing.

Portadas en `public/img/blog/<slug>/cover.jpg` (1200×630, < 200 KB).

## 11. Verificación

- `npx tsc --noEmit` limpio.
- `pnpm lint` limpio.
- `pnpm build` correcto **offline** (proxies a puerto muerto), con las nuevas rutas estáticas.
- Smoke test con `next start`:
  - `/blog` lista los posts.
  - `/blog/<slug>` renderiza MDX, portada, JSON-LD.
  - `/rss.xml` responde XML válido.
  - `/blog/inventado` → 404 propio.
  - `sitemap.xml` incluye `/blog` y cada post.
  - Un post con `draft: true` no aparece en producción.
  - Nav marca "Blog" como activo en `/blog` y detalle.
  - Sin `fonts.googleapis` ni JS nuevo en el detalle.

## 12. Orden de ejecución

1. **Commit previo**: cerrar los 47 cambios pendientes (español, CV, limpieza, preloader, fonts) para no mezclar diffs.
2. Dependencias + `lib/blog.ts` + estilos `prose`.
3. `app/blog/page.tsx` y `app/blog/[slug]/page.tsx`.
4. Navegación + teaser en la home.
5. RSS + sitemap + JSON-LD.
6. Posts iniciales + portadas.
7. Verificación completa + README y memoria del proyecto.
8. Commit + merge a `develop` **sin push** (salvo petición explícita).

## 13. Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| `next-mdx-remote` incompatible con Next 16 | Plan B con `@mdx-js/mdx`; la capa de datos no cambia |
| Conflicto `rss.xml` vs `[slug]` | Ruta estática tiene prioridad; verificar en smoke test |
| Portadas pesadas | Comprimir a < 200 KB, `sizes` correctos |
| Blog vacío al lanzar | Publicar 3 posts antes de exponer el ítem en el nav |
| Estilos `prose` chocan con Tailwind v4 | Plugin oficial + overrides mínimos con tokens |
| Duplicar lógica de metadata | Helper `buildPostMetadata(post)` compartido entre listado y detalle |

## 14. Criterio de done

- Blog navegable desde el sidebar y desde la home.
- Posts versionados en git, publicados con push.
- SEO: canonical, OG, JSON-LD, sitemap y RSS funcionando.
- `tsc`, `lint` y `build` limpios; smoke test pasado.
- README actualizado con cómo escribir y publicar un post.
