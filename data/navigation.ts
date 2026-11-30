export interface NavItem {
  href: string;
  label: string;
  icon?: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { href: "#hero", label: "Home", icon: "bi-house navicon" },
  { href: "#about", label: "About", icon: "bi-person navicon" },
  { href: "#resume", label: "Resume", icon: "bi-file-earmark-text navicon" },
  { href: "#portfolio", label: "Portfolio", icon: "bi-images navicon" },
  { href: "#services", label: "Services", icon: "bi-hdd-stack navicon" },
  { href: "#contact", label: "Contact", icon: "bi-envelope navicon" },
];
