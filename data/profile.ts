export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface InfoItem {
  label: string;
  value: string;
  icon: string;
}

export interface Profile {
  name: string;
  tagline: string;
  typedRoles: string[];
  title: string;
  city: string;
  bio: string[];
  birthday: string;
  age: string;
  website: string;
  phone: string;
  email: string;
  degree: string;
  freelance: string;
  profileImage: string;
  heroBackground: string;
  social: SocialLink[];
  info: InfoItem[];
  contact: {
    address: string;
    phone: string;
    email: string;
    mapEmbedUrl: string;
  };
}

export const profile: Profile = {
  name: "Haleym Hidalgo M",
  tagline: "Lead Tech, Full stack Developer, Freelancer",
  typedRoles: ["Lead Tech", "Full stack Developer", "Freelancer"],
  title: "AI Engineer | Software Engineer Senior | Desarrollador Technical Leader.",
  city: "Gran Santiago, Chile",
  bio: [
    "Lidero el ciclo completo de desarrollo, desde la definición de la arquitectura hasta el despliegue y mantenimiento.",
    "Con 20 años de trayectoria en el desarrollo de software, he aprendido que el éxito de un proyecto no solo depende de un código limpio, sino de una arquitectura sólida y un equipo cohesionado. He evolucionado de ser un desarrollador Full Stack centrado en la implementación a convertirme en un referente técnico que cierra la brecha entre las necesidades del negocio y la ejecución técnica.",
    "Visión Arquitectónica: Diseño soluciones escalables y mantenibles (no solo \"que funcionen\"), anticipando la deuda técnica antes de que ocurra.",
    "Liderazgo Técnico: Disfruto realizando Code Reviews constructivos, desbloqueando al equipo ante problemas complejos y mentoreando a desarrolladores para elevar el estándar técnico del grupo.",
    "Versatilidad Full Stack: Mi background profundo en Backend (PHP/Laravel/Symfony, Python/Django) y Frontend moderno (React, Next.js, React Native) me permite tener una visión 360° de los proyectos.",
    "A lo largo de mi carrera en sectores públicos y privados, he liderado la modernización de plataformas y optimización de bases de datos (Oracle, PostgreSQL), siempre bajo metodologías ágiles. Busco aportar mi experiencia para liderar equipos técnicos que prioricen la calidad, la eficiencia y el impacto real en el usuario. Si buscas un perfil que combine profundidad técnica con visión estratégica, conectemos.",
  ],
  birthday: "1 May 1995",
  age: "30",
  website: "www.example.com",
  phone: "+123 456 7890",
  email: "email@example.com",
  degree: "Master",
  freelance: "Available",
  profileImage: "/img/my-profile-img.jpg",
  heroBackground: "/img/hero-bg.jpg",
  social: [
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/haleymhidalgomoyetones/",
      icon: "bi-linkedin",
    },
    {
      name: "twitter",
      url: "https://x.com/haleymhm",
      icon: "bi-twitter-x",
    },
    {
      name: "instagram",
      url: "https://www.instagram.com/haleymhidalgom/",
      icon: "bi-instagram",
    },
    {
      name: "github",
      url: "https://github.com/Haleymhm/",
      icon: "bi-github",
    },
    {
      name: "cv",
      url: "/files/Haleym_Hidalgo-CV.pdf",
      icon: "bi-file-pdf",  
    },
  ],
  info: [
    { label: "Ubicación", value: "Gran Santiago, Chile", icon: "bi-geo-alt" },
    { label: "Puesto", value: "Desarrollador Fullstack en SOAINT", icon: "bi-briefcase" },
    { label: "Experiencia", value: "20 años en desarrollo de software", icon: "bi-clock-history" },
    { label: "Disponibilidad", value: "Open to work — presencial, híbrido o remoto", icon: "bi-check-circle" },
    { label: "Email", value: "haleymhm@gmail.com", icon: "bi-envelope" },
    { label: "Educación", value: "Ingeniería en Informática, UNELLEZ", icon: "bi-mortarboard" },
    { label: "Backend", value: "PHP · Laravel · Symfony · Python · Django", icon: "bi-server" },
    { label: "Frontend", value: "React · Next.js · React Native", icon: "bi-window-stack" },
  ],
  contact: {
    address: "A108 Adam Street, New York, NY 535022",
    phone: "+1 5589 55488 55",
    email: "info@example.com",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d48389.78314118045!2d-74.006138!3d40.710059!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1676961268712!5m2!1sen!2sus",
  },
};
