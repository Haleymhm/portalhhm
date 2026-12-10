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

## Estructura

```
app/
├── layout.tsx              # Root layout: fonts, metadata, Header/Footer
├── page.tsx                # Landing con todas las secciones
├── globals.css             # Tailwind + tokens de tema (CSS variables)
├── portfolio/[slug]/       # Rutas SSG de detalle por proyecto
├── services/[slug]/        # Rutas SSG de detalle por servicio
└── api/contact/route.ts    # POST endpoint (Resend + zod)

components/
├── layout/                 # Header, Footer, ScrollTop, Preloader
└── sections/               # Hero, About, Stats, Skills, Resume, Portfolio, Services, Testimonials, Contact

data/                       # Contenido tipado (profile, navigation, skills, resume, projects, services, testimonials, stats)
lib/                        # schemas (zod), cliente Resend
public/img/                 # assets migrados desde /assets/img del template original
```

## Comandos

```bash
pnpm install
cp .env.example .env.local  # editar con RESEND_API_KEY y CONTACT_TO_EMAIL
pnpm dev                    # desarrollo
pnpm build                  # build de producción (genera 21 rutas estáticas)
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

## Notas

- Las plantillas HTML estáticas `portfolio-details.html`, `service-details.html` y `starter-page.html` del template original quedan **fuera de este nuevo proyecto** (se reemplazan por `/portfolio/[slug]` y `/services/[slug]`).
- El contenido del sitio está basado en el perfil real de LinkedIn de Haleym (extraído en `linkedin-profile.md`): About, Resume, Skills, Stats, Portfolio, Services y Testimonials usan datos reales. Los porcentajes de Skills son estimaciones y las imágenes de Portfolio/Testimonials son placeholders del template — reemplazar cuando haya assets propios.
- El sidebar fijo de Header se muestra en `xl:` (≥1280px). En móvil es un drawer que se activa con el botón toggle.

copyright 2026 Haleym Hidalgo M
