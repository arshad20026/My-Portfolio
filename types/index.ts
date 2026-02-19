export interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  icon: string;
  category: string;
}

export interface NavLink {
  label: string;
  href: string;
}
