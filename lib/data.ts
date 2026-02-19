import { Project, Skill, NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const projects: Project[] = [
  {
    title: "Flux Pay",
    description:
      "Full-stack fintech payment app with real-time balance updates via WebSockets, JWT auth, beneficiary management, and dark-themed responsive UI.",
    tech: ["Next.js 16", "React 19", "TypeScript", "Express.js", "Prisma", "WebSockets", "JWT", "SQLite"],
    github: "https://github.com/arshad20026/fluxpay",
    featured: true,
  },
  {
    title: "SkillLens AI",
    description:
      "AI-powered skill-gap analyzer that maps user profiles to personalized learning roadmaps using Google Gemini API with rule-based fallback logic.",
    tech: ["Next.js", "TypeScript", "Gemini API", "Prisma", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/arshad20026/skilllens-ai",
    featured: true,
  },
  {
    title: "Sun Down Studio",
    description:
      "Responsive marketing website with custom marquee animation, cinematic hero section, CTA-driven footer, and reusable design-token components.",
    tech: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Lucide Icons"],
    github: "https://github.com/arshad20026/sun-down",
  },
];

export const skills: Skill[] = [
  // Languages
  { name: "JavaScript", icon: "javascript", category: "Languages" },
  { name: "TypeScript", icon: "typescript", category: "Languages" },
  { name: "Python", icon: "python", category: "Languages" },
  { name: "Java", icon: "java", category: "Languages" },
  { name: "C++", icon: "cplusplus", category: "Languages" },
  // Frontend
  { name: "React", icon: "react", category: "Frontend" },
  { name: "Next.js", icon: "nextjs", category: "Frontend" },
  { name: "Tailwind CSS", icon: "tailwindcss", category: "Frontend" },
  { name: "HTML5", icon: "html5", category: "Frontend" },
  { name: "CSS3", icon: "css3", category: "Frontend" },
  // Backend
  { name: "Node.js", icon: "nodejs", category: "Backend" },
  { name: "Express.js", icon: "express", category: "Backend" },
  // Databases
  { name: "MongoDB", icon: "mongodb", category: "Databases" },
  { name: "PostgreSQL", icon: "postgresql", category: "Databases" },
  { name: "MySQL", icon: "mysql", category: "Databases" },
  { name: "Redis", icon: "redis", category: "Databases" },
  // DevOps
  { name: "AWS", icon: "amazonwebservices", category: "DevOps" },
  { name: "Docker", icon: "docker", category: "DevOps" },
  { name: "GitHub Actions", icon: "githubactions", category: "DevOps" },
  { name: "Linux", icon: "linux", category: "DevOps" },
  { name: "Git", icon: "git", category: "DevOps" },
];

export const certifications = [
  "Python Object-Oriented Programming (OOP): A Hands-On Approach",
  "GitHub Actions for CI/CD",
  "AWS Solutions Architecture Job Simulation",
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Rama University",
    location: "Kanpur, India",
    year: "2024 – 2026",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Makhanlal Chaturvedi National University",
    location: "Bhopal, India",
    year: "2021 – 2024",
  },
];
