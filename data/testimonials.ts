export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image?: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Excelente programador y trabajador. Atento a los detalles en los sistemas que desarrolla. Siempre presto a escuchar sugerencias.",
    name: "Juan Cecilio Duran Romero",
    role: "Software Engineer II | NodeJs | TS | NestJs | Python | AWS",
  },
  {
    quote:
      "Un excelente trabajador, programador, proactivo, cumple con las entregas a tiempo. Fui su jefe en TIC en la UNELLEZ y después pasó a ser parte de dos investigaciones dentro de la UNELLEZ. Ordenado y responsable en los niveles de seguridad al desarrollar software. Sabe trabajar en equipo y bajo presión.",
    name: "Dr. Darjeling Silva, PhD",
    role: "Mentora de Proyectos, Tesis Doctorales y Diseños Curriculares",
  },
  {
    quote:
      "We worked in the same department and participated in the improvements of our services. Haleym was key part in the development and customization of the ERP software using our software stack (LAMP + PostgreSQL). Challenges was part of our day by day and even in hard conditions Haleym always delivered.",
    name: "Francesco Bortolussi",
    role: "Solution Architecture Sr Manager at OverIT",
  },
  {
    quote:
      "Persona proactiva y muy profesional. Excelente desarrollador.",
    name: "Raúl Mercado",
    role: "IT administrator at FinSANA",
  },
  {
    quote:
      "Es un desarrollador muy capaz, con una gran visión y muy metódico. Además posee un muy buen nivel de habilidades blandas, que es raro en un desarrollador con tan buen nivel técnico como él.",
    name: "Eduardo Rodríguez",
    role: "Desarrollador de Software",
  },
];
