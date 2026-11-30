export interface Stat {
  icon: string;
  end: number;
  duration: number;
  label: string;
  description: string;
}

export const stats: Stat[] = [
  {
    icon: "bi-clock-history",
    end: 20,
    duration: 2,
    label: "Años de experiencia",
    description: "en desarrollo de software",
  },
  {
    icon: "bi-briefcase",
    end: 6,
    duration: 1.5,
    label: "Empresas",
    description: "sectores público y privado",
  },
  {
    icon: "bi-patch-check",
    end: 10,
    duration: 1.5,
    label: "Certificaciones",
    description: "AWS y Platzi",
  },
  {
    icon: "bi-people",
    end: 500,
    duration: 2,
    label: "Contactos",
    description: "en LinkedIn",
  },
];
