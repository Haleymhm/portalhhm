export interface Skill {
  name: string;
  value: number;
  category: "frontend" | "backend" | "tools";
}

// Porcentajes estimados — ajustar a gusto.
export const skills: Skill[] = [
  { name: "Next.js", value: 90, category: "frontend" },
  { name: "React.js", value: 90, category: "frontend" },
  { name: "JavaScript", value: 90, category: "frontend" },
  { name: "CSS", value: 85, category: "frontend" },
  { name: "HTML", value: 90, category: "frontend" },
  { name: "Vue.js", value: 70, category: "frontend" },
  { name: "PHP", value: 95, category: "backend" },
  { name: "Laravel", value: 90, category: "backend" },
  { name: "Symfony", value: 80, category: "backend" },
  { name: "Python / Django", value: 85, category: "backend" },
  { name: "SQL (Oracle / PostgreSQL)", value: 85, category: "backend" },
  { name: "Git / Bitbucket", value: 90, category: "tools" },
  { name: "Inteligencia Artificial", value: 80, category: "tools" },
  { name: "Trello", value: 70, category: "tools" },
];
