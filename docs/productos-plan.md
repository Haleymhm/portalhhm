# Plan — Añadir 3 proyectos propios a la categoría "Productos"

> Estado: **implementado**.
> Fecha: diciembre 2026.
> Alcance: agregar **solo** Extracto, CRM Minimalista y VeteriApp a la sección Portafolio.

## 1. Objetivo

Incorporar tres aplicaciones propias al portafolio, en una categoría nueva llamada **Productos**, sin mezclarlas con los proyectos de clientes (SII, Ollamani, CMF, etc.).

| Proyecto | Repo(s) | Demo |
| --- | --- | --- |
| **Extracto** | `Haleymhm/myrag` | https://extractorrag.vercel.app/ |
| **CRM Minimalista** | `Haleymhm/crm-freelancer` | https://crm-minimalist.vercel.app |
| **VeteriApp** | `Haleymhm/VeteriApp-web` + `Haleymhm/VeteriApp-mobile` | https://veteriapp-web.vercel.app |

Quedan **fuera de alcance**: Reyes Piscinas, Gestión de Actividades, Análisis de Sentimiento, Acelerador de Microservicios, Facturación Web, StampaApp y cualquier otro repo. Tampoco se modifican los 8 proyectos existentes ni sus imágenes.

## 2. Cambios en el modelo de datos

Archivo: `data/projects.ts`

### 2.1 Categoría nueva

```ts
export type PortfolioCategory = "app" | "migration" | "web" | "product";
```

Agregar a `portfolioCategories`:

```ts
{ id: "product", label: "Productos" },
```

Orden recomendado: `Todos`, `Aplicaciones`, `Productos`, `Migraciones`, `Portales`.

### 2.2 Campos nuevos

```ts
export interface PortfolioLink {
  label: string;
  url: string;
}

export interface PortfolioItem {
  slug: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  image: string;
  gallery: string;
  tech?: string[];
  details?: {
    client?: string;
    projectDate?: string;
    projectUrl?: string;      // se usa como demo
    repoUrl?: string;         // repositorio principal
    links?: PortfolioLink[];  // links extra (ej. app móvil)
    highlights?: string[];    // 3 bullets de valor
    fullDescription?: string;
  };
}
```

- `projectUrl` ya existe y no se usa en los proyectos actuales; se reutiliza como **demo**.
- `repoUrl`, `links`, `highlights` y `tech` son nuevos y opcionales.
- No hace falta migrar los 8 proyectos existentes.

### 2.3 Ubicación en el array

Insertar los tres proyectos **al inicio** de `portfolio`, en este orden:

1. Extracto
2. CRM Minimalista
3. VeteriApp

Así aparecen primero en "Todos" y encabezan la navegación anterior/siguiente.

## 3. Fichas de contenido

### 3.1 Extracto

```ts
{
  slug: "extracto",
  title: "Extracto — Pipeline RAG documental",
  category: "product",
  description:
    "Convierte facturas, recibos y contratos en datos estructurados y consultables en lenguaje natural con visión LLM y pgvector.",
  image: "/img/portfolio/extracto.jpg",
  gallery: "portfolio-gallery-app",
  tech: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "PostgreSQL",
    "pgvector",
    "DeepSeek Vision",
    "Zod",
    "Vitest",
  ],
  details: {
    projectDate: "2026",
    projectUrl: "https://extractorrag.vercel.app/",
    repoUrl: "https://github.com/Haleymhm/myrag",
    highlights: [
      "Ingesta multimodal de PDF, PNG, JPEG y WEBP con extracción estructurada.",
      "Persistencia dual: tablas relacionales y embeddings vectoriales con índice HNSW.",
      "Chat RAG con enrutamiento híbrido entre búsqueda semántica y consultas SQL.",
    ],
    fullDescription:
      "Espacio de trabajo documental que ingiere PDFs e imágenes, extrae datos con un modelo multimodal, los valida con Zod y los persiste en PostgreSQL. Combina búsqueda vectorial con Text-to-SQL para responder preguntas sobre los documentos citando siempre la fuente.",
  },
},
```

### 3.2 CRM Minimalista

```ts
{
  slug: "crm-minimalista",
  title: "CRM Minimalista",
  category: "product",
  description:
    "CRM para agencias y negocios de servicios: pipeline Kanban, cotizaciones, facturación y seguimiento de clientes.",
  image: "/img/portfolio/crm-minimalista.jpg",
  gallery: "portfolio-gallery-app",
  tech: [
    "Next.js 16",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "Auth.js",
    "Tailwind CSS",
    "shadcn/ui",
    "dnd-kit",
  ],
  details: {
    projectDate: "2026",
    projectUrl: "https://crm-minimalist.vercel.app",
    repoUrl: "https://github.com/Haleymhm/crm-freelancer",
    highlights: [
      "Pipeline visual con dnd-kit y estados personalizables.",
      "Cotizaciones, facturas y recordatorios de seguimiento.",
      "Dashboard de ventas, conversión y exportación a CSV.",
    ],
    fullDescription:
      "CRM ligero que cubre el ciclo comercial de una agencia: contactos y empresas, pipeline Kanban, cotizaciones, recordatorios, facturación básica y reportes. Construido con Next.js, Prisma y PostgreSQL, con autenticación por credenciales.",
  },
},
```

### 3.3 VeteriApp

```ts
{
  slug: "veteriapp",
  title: "VeteriApp — Gestión veterinaria",
  category: "product",
  description:
    "Plataforma web y móvil para clínicas veterinarias: agenda, historial médico, roles, PDF y notificaciones.",
  image: "/img/portfolio/veteriapp.jpg",
  gallery: "portfolio-gallery-app",
  tech: [
    "Next.js 16",
    "TypeScript",
    "Prisma",
    "PostgreSQL",
    "React Native",
    "Expo",
    "Resend",
    "FullCalendar",
  ],
  details: {
    projectDate: "2026",
    projectUrl: "https://veteriapp-web.vercel.app",
    repoUrl: "https://github.com/Haleymhm/VeteriApp-web",
    links: [
      {
        label: "App móvil",
        url: "https://github.com/Haleymhm/VeteriApp-mobile",
      },
    ],
    highlights: [
      "Roles Admin, Veterinario, Recepcionista y Cliente con autenticación JWT.",
      "Agenda con FullCalendar, historial médico completo y exportación PDF.",
      "App móvil del portal del cliente con React Native + Expo.",
    ],
    fullDescription:
      "Sistema integral para clínicas veterinarias con portal de clientes y app móvil. Gestiona usuarios y roles, mascotas, citas con calendario, historial médico (vacunas, desparasitación, consultas), generación de PDF, personalización de marca y notificaciones por email.",
  },
},
```

## 4. Imágenes

Crear tres imágenes en `public/img/portfolio/`:

| Archivo | Origen sugerido |
| --- | --- |
| `extracto.jpg` | Captura del workspace o de la pantalla de ingesta de https://extractorrag.vercel.app/ |
| `crm-minimalista.jpg` | Captura del dashboard o del pipeline Kanban; si el login bloquea, usar la pantalla de acceso o levantar el proyecto con datos seed |
| `veteriapp.jpg` | `banner.png` del repo `VeteriApp-web` o captura de https://veteriapp-web.vercel.app/signin |

Requisitos:

- Formato JPG, 1200×900 (4:3, igual que las imágenes actuales).
- Peso ideal < 200 KB.
- Sin datos personales reales; usar datos de demo.
- No reutilizar placeholders del template.

## 5. Cambios en componentes

### 5.1 `components/sections/Portfolio.tsx`

- No requiere cambios para el filtro: la nueva categoría aparece automáticamente desde `portfolioCategories`.
- Opcional: mostrar hasta 3 chips de `tech` debajo de la descripción para diferenciar los productos.
- Mantener el patrón actual: tarjeta clicable, enlace "Visitar" al detalle e "Imagen" para ampliar.
- Verificar que las tarjetas nuevas no rompan la altura del grid.

### 5.2 `app/portfolio/[slug]/page.tsx`

Añadir, en este orden:

1. **Tecnologías** debajo de la descripción: chips con `project.tech`.
2. **Lo que incluye**: lista con `project.details.highlights`.
3. **Acciones**:
   - Botón "Ver demo" si existe `details.projectUrl` (etiqueta actual "Ver proyecto" puede cambiarse a "Ver demo").
   - Botón "Código" si existe `details.repoUrl`.
   - Botón extra por cada `details.links` (ej. "App móvil").
   - Todos con `target="_blank"` y `rel="noreferrer noopener"`.
4. **Facts**: para productos, mostrar solo "Periodo"; "Cliente" queda vacío y no se renderiza.
5. **Open Graph**: actualizar las dimensiones de la imagen de 1024×768 a 1200×900 para que coincidan con las nuevas portadas.

La navegación anterior/siguiente y `generateStaticParams` se actualizan solas al leer `portfolio`.

## 6. SEO y sitemap

- `app/sitemap.ts` recorre `portfolio`, así que las tres URLs se agregan automáticamente.
- `generateMetadata` del detalle usa `title` y `description` de cada ficha.
- Verificar que las URLs nuevas queden en `sitemap.xml`:
  - `/portfolio/extracto`
  - `/portfolio/crm-minimalista`
  - `/portfolio/veteriapp`
- No hay cambios en navegación ni en la home.

## 7. Verificación

Ejecutar:

```bash
npx tsc --noEmit
pnpm lint
HTTP_PROXY=http://127.0.0.1:9 HTTPS_PROXY=http://127.0.0.1:9 ALL_PROXY=http://127.0.0.1:9 pnpm build
```

El build debe generar 3 rutas SSG nuevas para los productos.

Smoke test con `pnpm start`:

- [ ] La sección Portafolio muestra el filtro **Productos**.
- [ ] El filtro **Productos** muestra exactamente 3 tarjetas.
- [ ] "Todos" muestra los 8 proyectos existentes + los 3 nuevos.
- [ ] Las tarjetas enlazan a `/portfolio/<slug>`.
- [ ] Cada detalle muestra tecnologías, highlights y botones de demo/código.
- [ ] Los enlaces externos abren en pestaña nueva.
- [ ] La navegación anterior/siguiente incluye los productos.
- [ ] `sitemap.xml` incluye las 3 URLs.
- [ ] Las 3 imágenes cargan sin deformarse.
- [ ] Los demos responden:
  - Extracto: 200.
  - CRM: 200 (redirige a `/login`).
  - VeteriApp: 200 (redirige a `/signin`).
- [ ] Las páginas existentes siguen funcionando.

## 8. Orden de ejecución

1. Actualizar `data/projects.ts`: tipo, categoría, interfaces y las 3 fichas.
2. Ajustar `app/portfolio/[slug]/page.tsx`: tech, highlights, botones y OG.
3. Ajuste opcional de `components/sections/Portfolio.tsx` con chips de tech.
4. Crear y optimizar las 3 imágenes.
5. Ejecutar `tsc`, `lint` y `build`.
6. Smoke test con `next start`.
7. Actualizar README si se documenta la nueva categoría.
8. **No commitear**: el usuario revisa y commitea manualmente.

## 9. Criterios de aceptación

- Existe la categoría **Productos** y filtra solo los 3 proyectos indicados.
- Extracto, CRM Minimalista y VeteriApp tienen ficha, imagen, stack, highlights y enlaces.
- No se agregó ningún otro proyecto ni se modificó el contenido de los 8 existentes.
- `tsc`, `lint` y `build` limpios.
- `/portfolio/extracto`, `/portfolio/crm-minimalista` y `/portfolio/veteriapp` responden 200.
- `sitemap.xml` incluye las 3 URLs.
