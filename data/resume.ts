export interface ResumeItem {
  title: string;
  subtitle: string;
  period: string;
  location?: string;
  description?: string;
  bullets?: string[];
}

export interface ResumeGroup {
  heading: string;
  items: ResumeItem[];
}

export interface Summary {
  name: string;
  intro: string;
  bullets: string[];
}

export interface Resume {
  intro: string;
  summary: Summary;
  groups: ResumeGroup[];
}

export const resume: Resume = {
  intro:
    "20 años de trayectoria en desarrollo de software, liderando el ciclo completo de desarrollo desde la arquitectura hasta el despliegue y mantenimiento.",
  summary: {
    name: "Haleym Hidalgo Moyetones",
    intro:
      "Ingeniero de IA y Líder Técnico con 20 años de experiencia. Evolucioné de desarrollador Full Stack a referente técnico que cierra la brecha entre las necesidades del negocio y la ejecución técnica, en sectores públicos y privados.",
    bullets: [
      "Gran Santiago, Chile",
      "haleymhm@gmail.com",
      "linkedin.com/in/haleymhidalgomoyetones",
    ],
  },
  groups: [
    {
      heading: "Educación",
      items: [
        {
          title: "T.S.U. Analista de Sistemas, Informática",
          subtitle: "Instituto Universitario de Tecnología para la Informatica",
          period: "1999 – 2022",
        },
        {
          title: "Ingeniería en Informática",
          subtitle:
            "Universidad Nacional Experimental de los Llanos Occidentales \"Ezequiel Zamora\", Barinas",
          period: "Venezuela",
        },
      ],
    },
    {
      heading: "Experiencia Profesional",
      items: [
        {
          title: "Desarrollador Fullstack",
          subtitle: "SOAINT · En remoto",
          period: "abr. 2024 – actualidad",
          bullets: [
            "Migración del Backend \"Registro de Empresas y Sociedades\" del Servicio de Impuestos Internos desde Java 5 (Spring 3.0.2, Axis 1.3, FOP 0.95) a Java 25 con Spring Boot 4 y Spring Data JDBC",
            "Gestión de Pólizas de Seguros para el Grupo Ollamani México (Next.js, MySQL)",
            "Control de Incidencias para el Grupo Ollamani México (Next.js, PostgreSQL)",
            "Gestión de Estacionamientos para el Grupo Ollamani México (Next.js, React Native, MySQL)",
            "GO-Capturador para Transelec (Django, ReactJS)",
            "Iniciativas de mejora aplicando IA",
          ],
        },
        {
          title: "Analista programador",
          subtitle: "SOAINT",
          period: "nov. 2021 – mar. 2024",
          bullets: [
            "Desarrollo del Sistema de Registro de Sesiones del Consejo CMF (PHP 5.6, Oracle, jQuery)",
            "Migración del portal de CMF de PHP 5.3 a PHP 8.2",
            "Migración de la Intranet CMF de PHP 5.3 a PHP 8.2",
          ],
        },
        {
          title: "Ingeniero Fullstack",
          subtitle: "WebClass · Huechuraba, Santiago · Presencial",
          period: "may. 2020 – oct. 2021",
          bullets: [
            "Levantar requerimientos, diseñar, codificar y probar software velando por la calidad y performance de los componentes desarrollados",
            "Cumplimiento de las normas de desarrollo establecidas",
          ],
        },
        {
          title: "Desarrollador Senior",
          subtitle: "Apiux Tecnología · Híbrido",
          period: "feb. 2020 – jun. 2020",
          bullets: [
            "Integración del portal de pagos de la Tesorería General de la República para el Gobierno Digital",
            "Desarrollo de buscador con ElasticSearch para el portal del Poder Judicial",
          ],
        },
        {
          title: "Programador web",
          subtitle: "Newborder Business Center",
          period: "dic. 2019 – feb. 2020",
        },
        {
          title: "Desarrollador web",
          subtitle: "Bunttech · Las Condes, Santiago · Presencial",
          period: "ene. 2019 – nov. 2019",
          bullets: [
            "Software de gestión empresarial para la certificación ISO 45001 (Seguridad y Salud en el Trabajo) con Laravel 5.8, jQuery y MySQL",
          ],
        },
        {
          title: "Administrador de Tecnologías de la Información",
          subtitle:
            "Universidad Nacional Experimental de los Llanos Occidentales \"Ezequiel Zamora\", Barinas",
          period: "ene. 2016 – nov. 2018",
        },
        {
          title: "Coordinador de Sistemas de Información, RRHH",
          subtitle:
            "Universidad Nacional Experimental de los Llanos Occidentales \"Ezequiel Zamora\", Barinas",
          period: "abr. 2016 – feb. 2017",
          bullets: [
            "Análisis, diseño y elaboración de aplicaciones para sistematizar los procesos de Recursos Humanos",
            "Ejecución de pruebas de aplicaciones y administración de la base de datos del Sistema de Gestión Administrativa",
            "Evaluación de software desarrollado por terceros",
          ],
        },
        {
          title: "Analista de Sistemas",
          subtitle:
            "Universidad Nacional Experimental de los Llanos Occidentales \"Ezequiel Zamora\", Barinas",
          period: "oct. 2010 – dic. 2015",
          bullets: [
            "Desarrollo de aplicaciones con Laravel, Symfony, Composer, jQuery y PHP sobre PostgreSQL y MySQL",
            "Documentación de proyectos y supervisión del personal a cargo",
          ],
        },
        {
          title: "Técnico de Recursos Informáticos",
          subtitle:
            "Universidad Nacional Experimental de los Llanos Occidentales \"Ezequiel Zamora\", Barinas",
          period: "oct. 2003 – sept. 2010",
        },
      ],
    },
  ],
};
