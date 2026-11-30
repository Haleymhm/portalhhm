export type PortfolioCategory = "app" | "migration" | "web";

export interface PortfolioItem {
  slug: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  image: string;
  gallery: string;
  details?: {
    client?: string;
    projectDate?: string;
    projectUrl?: string;
    fullDescription?: string;
  };
}

export const portfolio: PortfolioItem[] = [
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
  { id: "migration", label: "Migraciones" },
  { id: "web", label: "Portales" },
];

export function getProjectBySlug(slug: string): PortfolioItem | undefined {
  return portfolio.find((p) => p.slug === slug);
}
