export type ProjectCategory =
  | "Full-Stack"
  | "Frontend & UI"
  | "TypeScript & Next.js";

export interface Project {
  title: string;
  monogram: string;
  description: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveUrlIsPlaceholder?: boolean;
  status: "Featured" | "Concept";
  accent: "cyan" | "indigo" | "violet";
}

export interface Experience {
  role: string;
  organization: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
  focus: string;
  medium?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  imagePath?: string;
  date?: string;
  verificationUrl?: string;
}

export interface Degree extends Education {
  degree: string;
}

export interface PortfolioProfile {
  name: string;
  initials: string;
  brand: string;
  headline: string;
  roleLine: string;
  availability: string;
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  linkedin: string;
  facebook: string;
  github: string;
  cvPath: string;
  photoPath: string;
  summary: string[];
}
