export interface Service {
  slug: string;
  title: string;
  icon: string;
  description: string;
  fullDescription?: string;
}

export const services: Service[] = [
  {
    slug: "desarrollo-full-stack",
    title: "Desarrollo Full Stack",
    icon: "bi-code-slash",
    description:
      "Aplicaciones web completas con Next.js, React y React Native en el frontend, y PHP/Laravel/Symfony o Python/Django en el backend.",
    fullDescription:
      "Desarrollo de aplicaciones web completas con más de 20 años de experiencia. Frontend moderno (React, Next.js, React Native) y backend sólido (PHP con Laravel y Symfony, Python con Django). Entrego código limpio, mantenible y con buena performance, desde la definición del requerimiento hasta el despliegue.",
  },
  {
    slug: "modernizacion-legacy",
    title: "Modernización de sistemas legacy",
    icon: "bi-arrow-repeat",
    description:
      "Migración y actualización de sistemas antiguos: PHP 5 → 8, Java 5 → 25 con Spring Boot, y modernización de arquitecturas.",
    fullDescription:
      "Experiencia real en migraciones críticas: portal e intranet de la CMF de PHP 5.3 a PHP 8.2, backend del SII de Java 5 con Spring 3.0.2 a Java 25 con Spring Boot 4, y sistemas Laravel/Symfony antiguos a versiones actuales. Reduzco la deuda técnica sin frenar la operación.",
  },
  {
    slug: "arquitectura-codigo-limpio",
    title: "Arquitectura y código limpio",
    icon: "bi-diagram-3",
    description:
      "Diseño de soluciones escalables y mantenibles, anticipando deuda técnica antes de que ocurra.",
    fullDescription:
      "Visión arquitectónica: diseño soluciones escalables y mantenibles (no solo \"que funcionen\"), anticipando deuda técnica antes de que ocurra. Code reviews constructivos, estándares de calidad y buenas prácticas para que el equipo entregue con confianza.",
  },
  {
    slug: "ia-aplicada",
    title: "IA aplicada",
    icon: "bi-robot",
    description:
      "Integración de inteligencia artificial en productos y flujos de trabajo: Prompt Engineering y mejora de procesos con IA.",
    fullDescription:
      "Aplico inteligencia artificial a problemas reales de negocio: Prompt Engineering con ChatGPT, mejora de procesos con IA y experiencias prácticas llevando IA a proyectos de desarrollo (incluida la iniciativa \"Mejorar con la IA\" en SOAINT).",
  },
  {
    slug: "optimizacion-bases-datos",
    title: "Optimización de bases de datos",
    icon: "bi-database",
    description:
      "Diseño, migración y optimización de bases de datos Oracle, PostgreSQL y MySQL.",
    fullDescription:
      "Optimización de bases de datos en sectores público y privado: Oracle, PostgreSQL y MySQL. Migraciones de esquemas, mejora de consultas y rendimiento, y diseño de modelos de datos para sistemas transaccionales críticos.",
  },
  {
    slug: "liderazgo-tecnico",
    title: "Liderazgo técnico y mentoring",
    icon: "bi-people",
    description:
      "Dirección de equipos técnicos, code reviews, mentoreo de desarrolladores y metodologías ágiles.",
    fullDescription:
      "Liderazgo de equipos multidisciplinarios: code reviews constructivos, desbloqueo ante problemas complejos y mentoreo para elevar el estándar técnico del grupo. Trabajo bajo metodologías ágiles, cerrando la brecha entre negocio y ejecución técnica.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
