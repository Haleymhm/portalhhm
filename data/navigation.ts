export interface NavItem {
  href: string;
  label: string;
  icon?: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { href: "#hero", label: "Inicio", icon: "bi-house" },
  { href: "#about", label: "Acerca de", icon: "bi-person" },
  { href: "#resume", label: "Currículum", icon: "bi-file-earmark-text" },
  { href: "#portfolio", label: "Portafolio", icon: "bi-images" },
  { href: "#services", label: "Servicios", icon: "bi-hdd-stack" },
  { href: "/blog", label: "Blog", icon: "bi-journal-text" },
  { href: "#contact", label: "Contacto", icon: "bi-envelope" },
];
