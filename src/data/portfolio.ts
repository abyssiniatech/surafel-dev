import type {
  Certification,
  Education,
  Experience,
  PortfolioProfile,
  Project,
} from "@/types/portfolio";

export const projects: Project[] = [
  {
    title: "AgriConnect",
    monogram: "AG",
    description:
      "AgriConnect gives farmers, suppliers, and customers a place to share product information and coordinate agricultural commerce. Stack: React, Node.js, REST APIs, and database design.",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    tags: ["React", "Node.js", "REST API", "Database Design"],
    status: "Featured",
    accent: "cyan",
    githubUrl: "https://github.com",
  },
  {
    title: "Skills Tracker",
    monogram: "ST",
    description:
      "People need a consistent way to record skills and progress. This CRUD app uses React 19, TypeScript, Vite, and Tailwind CSS, with deployment on Vercel.",
    category: "Frontend & UI",
    categories: ["Frontend & UI", "TypeScript & Next.js"],
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    status: "Featured",
    accent: "indigo",
    githubUrl: "https://github.com",
  },
  {
    title: "School Management Dashboard",
    monogram: "SM",
    description:
      "School staff need to manage student and staff records, control access by role, and review enrollment reports. This concept uses MongoDB, Express, React, and Node.js.",
    category: "Full-Stack",
    categories: ["Full-Stack"],
    tags: ["MERN Stack", "MongoDB", "Express", "React", "Node.js"],
    status: "Concept",
    accent: "violet",
    githubUrl: "https://github.com",
  },
  {
    title: "Personal Finance Tracker",
    monogram: "PF",
    description:
      "This app lets users record expenses, group them by category, and compare spending with budgets. Stack: TypeScript, React, and Tailwind CSS.",
    category: "Frontend & UI",
    categories: ["Frontend & UI", "TypeScript & Next.js"],
    tags: ["TypeScript", "React", "Tailwind CSS"],
    status: "Featured",
    accent: "cyan",
    githubUrl: "https://github.com",
  },
  {
    title: "Weather & Forecast",
    monogram: "WX",
    description:
      "This responsive dashboard concept puts current conditions and a multi-day forecast in one view. It uses Next.js, TypeScript, and external REST APIs.",
    category: "TypeScript & Next.js",
    categories: ["TypeScript & Next.js", "Frontend & UI"],
    tags: ["Next.js", "TypeScript", "REST API", "Responsive UI"],
    status: "Concept",
    accent: "indigo",
    githubUrl: "https://github.com",
  },
  {
    title: "Health & BMI Analytics",
    monogram: "HB",
    description:
      "Users enter height and weight to see a BMI estimate and general reference range. Built with TypeScript; BMI is not a medical diagnosis.",
    category: "Frontend & UI",
    categories: ["Frontend & UI", "TypeScript & Next.js"],
    tags: ["TypeScript", "Frontend Architecture"],
    status: "Featured",
    accent: "violet",
    githubUrl: "https://github.com",
  },
];
