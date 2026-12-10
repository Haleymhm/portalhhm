export type PortfolioCategory = "app" | "migration" | "web" | "product";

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
    projectUrl?: string;
    repoUrl?: string;
    links?: PortfolioLink[];
    highlights?: string[];
    fullDescription?: string;
  };
}

export const portfolio: PortfolioItem[] = [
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
  {
    slug: "registro-empresas-sii",
    title: "Registro de Empresas y Sociedades — SII",
    category: "migration",
    description:
      "Migración del backend del Servicio de Impuestos Internos de Java 5 a Java 25 con Spring Boot 4",
    image: "/img/portfolio/app-1.jpg",
    gallery: "portfolio-gallery-app",
    details: {
      client: "Servicio de Impuestos Internos (SII)",
      projectDate: "2024 – actualidad",
      fullDescription:
        "Migración del Backend \"Registro de Empresas y Sociedades\" del Servicio de Impuestos Internos desde Java 5 con Spring 3.0.2, Axis 1.3 y FOP 0.95 a Java 25 con Spring Boot 4 y Spring Data JDBC.",
    },
  },
  {
    slug: "polizas-ollamani",
    title: "Gestión de Pólizas de Seguros",
    category: "app",
    description:
      "Sistema de pólizas para el Grupo Ollamani México — Next.js y MySQL",
    image: "/img/portfolio/product-1.jpg",
    gallery: "portfolio-gallery-app",
    details: {
      client: "Grupo Ollamani México",
      projectDate: "2024 – actualidad",
      fullDescription:
        "Gestión de Pólizas de Seguros para el Grupo Ollamani México (Frontend: Next.js, Backend: Next.js, DB: MySQL).",
    },
  },
  {
    slug: "control-incidencias-ollamani",
    title: "Control de Incidencias",
    category: "app",
    description:
      "Sistema de control de incidencias para el Grupo Ollamani México — Next.js y PostgreSQL",
    image: "/img/portfolio/product-2.jpg",
    gallery: "portfolio-gallery-app",
    details: {
      client: "Grupo Ollamani México",
      projectDate: "2024 – actualidad",
      fullDescription:
        "Control de Incidencias para el Grupo Ollamani México (Stack: Next.js, DB: PostgreSQL).",
    },
  },
  {
    slug: "estacionamientos-ollamani",
    title: "Gestión de Estacionamientos",
    category: "app",
    description:
      "Web y app móvil (React Native) para el Grupo Ollamani México",
    image: "/img/portfolio/app-2.jpg",
    gallery: "portfolio-gallery-app",
    details: {
      client: "Grupo Ollamani México",
      projectDate: "2024 – actualidad",
      fullDescription:
        "Gestión de Estacionamientos para el Grupo Ollamani México (Frontend: Next.js, Backend: Next.js, App móvil: React Native, DB: MySQL).",
    },
  },
  {
    slug: "go-capturador-transelec",
    title: "GO-Capturador",
    category: "app",
    description:
      "Herramienta de captura para Transelec — Django (backend) y ReactJS (frontend)",
    image: "/img/portfolio/app-3.jpg",
    gallery: "portfolio-gallery-app",
    details: {
      client: "Transelec",
      projectDate: "2024 – actualidad",
      fullDescription:
        "GO-Capturador para Transelec (Backend: Django Framework, Frontend: ReactJS).",
    },
  },
  {
    slug: "migracion-cmf",
    title: "Migración portal e intranet CMF",
    category: "migration",
    description:
      "Migración de PHP 5.3 a PHP 8.2 del portal y la intranet de la CMF",
    image: "/img/portfolio/books-1.jpg",
    gallery: "portfolio-gallery-app",
    details: {
      client: "Comisión para el Mercado Financiero (CMF)",
      projectDate: "2021 – 2024",
      fullDescription:
        "Migración del portal de CMF de PHP 5.3 a PHP 8.2 y de la Intranet CMF de PHP 5.3 a PHP 8.2. Desarrollo del Sistema de Registro de Sesiones del Consejo CMF (PHP 5.6, Oracle, jQuery).",
    },
  },
  {
    slug: "portal-pagos-tesoreria",
    title: "Portal de pagos — Tesorería General",
    category: "web",
    description:
      "Integración del portal de pagos de la Tesorería para el Gobierno Digital",
    image: "/img/portfolio/product-3.jpg",
    gallery: "portfolio-gallery-app",
    details: {
      client: "Tesorería General de la República / Gobierno Digital",
      projectDate: "2020",
      fullDescription:
        "Integración de portal de pagos de la Tesorería General de la República para el Gobierno Digital.",
    },
  },
  {
    slug: "buscador-poder-judicial",
    title: "Buscador Poder Judicial",
    category: "web",
    description:
      "Buscador con ElasticSearch como motor de indexación para el Poder Judicial",
    image: "/img/portfolio/branding-1.jpg",
    gallery: "portfolio-gallery-app",
    details: {
      client: "Poder Judicial",
      projectDate: "2020",
      fullDescription:
        "Desarrollo de buscador utilizando ElasticSearch como motor de indexación para el portal del Poder Judicial.",
    },
  },
];

export const portfolioCategories: { id: PortfolioCategory | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "app", label: "Aplicaciones" },
  { id: "product", label: "Productos" },
  { id: "migration", label: "Migraciones" },
  { id: "web", label: "Portales" },
];

export function getProjectBySlug(slug: string): PortfolioItem | undefined {
  return portfolio.find((p) => p.slug === slug);
}
