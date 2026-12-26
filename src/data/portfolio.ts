import type {
  Certification,
  Education,
  Experience,
  PortfolioProfile,
  Project,
} from "@/types/portfolio";

export const profile: PortfolioProfile = {
  name: "Surafel Mengist Berehun",
  initials: "SM",
  brand: "surafel.dev",
  headline: "Full-Stack Software Engineer & Educator",
  roleLine: "MERN · Next.js · ASP.NET Core · Angular · Flutter",
  availability: "Open to remote software engineering roles",
  location: "Addis Ababa, Ethiopia",
  email: "surafelmengist2015@gmail.com",
  phone: "+251 977 898 771",
  whatsapp: "https://wa.me/251977898771",
  linkedin: "https://www.linkedin.com/in/surafelmengist",
  facebook: "https://web.facebook.com/profile.php?id=61573876482494",
  github: "https://github.com/abyssiniatech",
  cvPath: "/Surafel_Mengist_CV.pdf",
  photoPath: "/profile.jpg",
  summary: [
    "I’m Surafel Mengist Berehun, a full-stack software engineer and ICT and programming teacher in Addis Ababa, Ethiopia. I hold a BSc in Computer Science (GPA 3.56/4.00) and a BSc in Sport Science (GPA 3.38/4.00).",
    "I build web and mobile applications with React, Next.js, Angular, Flutter, and ASP.NET Core. My work includes frontend interfaces, REST APIs, and database-backed features.",
    "I have taught ICT and programming for more than 10 years while working as a freelance developer. I’m preparing to pursue an MSc in Germany, with interests in distributed systems and AI engineering.",
  ],
};

export const aboutParagraphs = profile.summary;

export const currentStatus = [
  {
    label: "Building",
    value: "AgriConnect and web applications with Next.js and ASP.NET Core",
    accent: "blue",
  },
  {
    label: "Learning",
    value: "German (A2), distributed systems, and AI engineering",
    accent: "violet",
  },
  {
    label: "Teaching",
    value: "ICT, programming, and sports data in Addis Ababa",
    accent: "emerald",
  },
] as const;

export const services = [
  {
    title: "Full-Stack Web Development",
    description:
      "Build web applications with React, Next.js, Angular, or ASP.NET Core, including the interface, API, and data layer.",
  },
  {
    title: "Cross-Platform Mobile Apps",
    description:
      "Build iOS and Android apps with Flutter and Dart from a shared codebase.",
  },
  {
    title: "API & Data Engineering",
    description:
      "Create REST and real-time APIs with PostgreSQL, MongoDB, EF Core, Prisma, and SignalR.",
  },
  {
    title: "UX, Accessibility & Performance",
    description:
      "Improve page layouts, keyboard access, load times, and search visibility across screen sizes.",
  },
] as const;

export const techStack = [
  {
    title: "Frontend & Mobile",
    items:
      "React 19, Next.js, Angular, TypeScript, JavaScript (ES6+), Flutter, Dart, Tailwind CSS, HTML5, CSS3, RxJS, Angular Signals",
  },
  {
    title: "Backend & Architecture",
    items:
      "Node.js, Express.js, ASP.NET Core, C#, Python, PHP, RESTful APIs, SignalR, Clean Architecture, CQRS + MediatR, JWT Authentication",
  },
  {
    title: "Databases & ORMs",
    items:
      "PostgreSQL, MongoDB, SQLite, Entity Framework Core, Prisma ORM",
  },
  {
    title: "DevOps, Cloud & Tools",
    items:
      "Git, GitHub (135+ Repositories), Docker, Postman, Linux Terminal, Vercel, Netlify, Swagger/OpenAPI, Figma, Agile/Scrum",
  },
] as const;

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
    githubUrl: "https://github.com/abyssiniatech/AgriConnect",
  },
  {
    title: "Skills Tracker",
    monogram: "ST",
    description:
      "People need a consistent way to record skills and track proficiency. This CRUD app uses React 19, TypeScript, Vite, and Tailwind CSS.",
    category: "Frontend & UI",
    categories: ["Frontend & UI", "TypeScript & Next.js"],
    tags: ["React 19", "TypeScript", "Vite", "Tailwind CSS"],
    status: "Featured",
    accent: "indigo",
    githubUrl: "https://github.com/abyssiniatech/Skills-Tracker",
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
    githubUrl: "https://github.com/abyssiniatech/School-Management-Dashboard",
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
    githubUrl: "https://github.com/abyssiniatech/Personal-Finance-Tracker",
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
    githubUrl: "https://github.com/abyssiniatech/Weather-Forecast",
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
    githubUrl: "https://github.com/abyssiniatech/Health-BMI-Analytics",
  },
];

export const experience: Experience[] = [
  {
    role: "Full-Stack Web Developer",
    organization: "Freelancer",
    location: "Addis Ababa, Ethiopia",
    period: "Aug 2023 – Present",
    responsibilities: [
      "Build and deploy responsive web applications with React, Next.js, Node.js, and ASP.NET Core.",
      "Design REST APIs, connect PostgreSQL and MongoDB databases, and add JWT authentication.",
      "Improve load times, browser compatibility, and code maintenance with Git and Agile practices.",
    ],
  },
  {
    role: "ICT & Programming Educator",
    organization: "Addis Ababa Education Bureau, Ministry of Education",
    location: "Addis Ababa, Ethiopia",
    period: "Feb 2015 – Present",
    responsibilities: [
      "Teach ICT fundamentals, programming logic, and digital literacy through practical lessons.",
      "Guide students through coding projects and use data and technology in physical education and sports training.",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Rift Valley University, Addis Ababa",
    period: "2018–2023",
    gpa: "3.56 / 4.00",
    focus:
      "Software Development, Data Structures & Algorithms, Database Design, Web Engineering",
    medium: "English",
  },
  {
    degree: "Bachelor of Science in Sport Science",
    institution: "Addis Ababa University",
    period: "2016–2022",
    gpa: "3.38 / 4.00",
    focus: "Exercise Physiology, Biomechanics, Sports Data Analysis",
    medium: "English",
  },
  {
    degree: "Video and Photo Editing Training Certificate",
    institution: "Liket College, Addis Ababa",
    period: "April 2023",
    gpa: "Completed",
    focus: "Three-month nonformal TVET program",
  },
];

export const certifications: Certification[] = [
  {
    name: "Advanced Digital Skills Hackathon",
    issuer: "Addis Ababa University · QIYAS Project",
    imagePath: "/certificates/hackathon.jpg",
    date: "Participation · October 5, 2026",
  },
  {
    name: "Full-Stack Software Development Bootcamp",
    issuer: "EASE-QIYAS Skills for Job · Entrepreneurship Development Institute",
    imagePath: "/certificates/full-stack-development.jpg",
    date: "Web & mobile · May–October 2026",
  },
  {
    name: "Legacy Responsive Web Design V8",
    issuer: "freeCodeCamp",
    imagePath: "/certificates/responsive-web-design.png",
    date: "Completed January 3, 2025 · Approx. 300 hours",
    verificationUrl:
      "https://freecodecamp.org/certification/surafel2025/responsive-web-design",
  },
  {
    name: "React + Redux",
    issuer: "SoloLearn",
    imagePath: "/certificates/react-redux-sololearn.png",
    date: "Issued March 6, 2025",
    verificationUrl: "https://www.sololearn.com/certificates/CC-VP4EBAYQ",
  },
  {
    name: "HTML, CSS, and Javascript for Web Developers",
    issuer: "Johns Hopkins University · Coursera",
    imagePath: "/certificates/html-css-javascript-coursera.jpg",
    date: "Completed August 18, 2024 · Approx. 4 hours",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/verify/XU3THXX9KF8Y",
  },
  {
    name: "Data Analytics Foundations: Turn Data into Insights",
    issuer: "IBM · Coursera",
    imagePath: "/certificates/ibm-data-analytics-coursera.jpg",
    date: "Completed May 31, 2023 · Approx. 11 hours",
    verificationUrl:
      "https://www.coursera.org/account/accomplishments/verify/9ZXGQ26C3N2B",
  },
  {
    name: "Video and Photo Editing Training",
    issuer: "Addis Ababa City Government TVET Agency · Liket College",
    imagePath: "/certificates/video-photo-editing-liket.jpg",
    date: "April 18, 2023 · Three-month nonformal TVET program",
  },
];

export const additionalCoursework: Certification[] = [
  {
    name: "Professional Foundations",
    issuer: "ALX Africa",
    date: "Issued April 15, 2025",
    verificationUrl: "https://savanna.alxafrica.com/certificates/CXHmn6LY5p",
  },
  { name: "Foundations of Project Management", issuer: "Google / Coursera" },
  { name: "Introduction to Cloud Computing", issuer: "IBM" },
  { name: "What is Data Science", issuer: "IBM" },
  { name: "Cybersecurity for Everyone", issuer: "University of Maryland" },
];

export const languages = [
  { name: "Amharic", level: "Native / Mother Tongue" },
  { name: "English", level: "C1 – Fluent / Academic Medium of Instruction" },
  { name: "German", level: "A2 – Elementary / Actively Learning" },
] as const;

export const writings = [
  {
    slug: "clean-architecture-nextjs-aspnet-core",
    title: "Clean Architecture in ASP.NET Core & Next.js: A Practical Guide",
    category: "Full-Stack Engineering",
    description:
      "A walkthrough of API boundaries, business logic, and data access in a Next.js and ASP.NET Core app.",
    sections: [
      {
        heading: "Trace the request",
        paragraphs: [
          "For a feature such as creating an order, follow the request from the Next.js form to an ASP.NET Core endpoint, through the application use case, and into persistence. Each boundary has one job: the UI gathers input, the endpoint handles HTTP, the use case applies rules, and infrastructure stores data.",
        ],
      },
      {
        heading: "Keep rules at the API boundary",
        paragraphs: [
          "Client-side checks improve feedback but are not security controls. Validate the request again on the server, enforce authorization on protected operations, and return consistent validation errors. Document the request and response with OpenAPI so the Next.js client can use the same field names and nullability.",
        ],
      },
      {
        heading: "Use only the layers you need",
        paragraphs: [
          "Keep use-case rules testable without a web server or live database, but do not add a mediator or interface for every class by default. Introduce another abstraction when it makes a real change easier to test or maintain.",
        ],
      },
    ],
    takeaways: [
      "Keep HTTP handling, application rules, and persistence responsibilities distinct.",
      "Validate and authorize requests on the server, even when the UI checks them too.",
      "Add abstractions when they improve testing or changeability, not by default.",
    ],
  },
  {
    slug: "teaching-programming-logic",
    title: "Teaching Programming Logic: Lessons from 10+ Years in the Classroom",
    category: "Education & Mentorship",
    description:
      "How I teach programming concepts through practical coding exercises.",
    sections: [
      {
        heading: "Start with a concrete problem",
        paragraphs: [
          "Before introducing syntax, use a familiar task such as calculating a total or comparing two scores. Ask students to name the input and desired output; this gives the code a purpose they can reason about.",
        ],
      },
      {
        heading: "Write and trace the steps",
        paragraphs: [
          "Put the solution into plain language or pseudocode before choosing a programming language. Then trace a normal input and an edge case in a small table, showing how each variable changes and why a condition evaluates the way it does.",
        ],
      },
      {
        heading: "Give learners a chance to change it",
        paragraphs: [
          "Once the first version works, ask learners to change a rule, add an input, or predict the result for a new value. Their explanation and test cases reveal whether they understand the logic, not just the syntax.",
        ],
      },
    ],
    takeaways: [
      "Define inputs and expected outputs before writing code.",
      "Trace both an ordinary case and an edge case step by step.",
      "Ask learners to explain and modify a working solution.",
    ],
  },
  {
    slug: "sports-data-with-software",
    title: "Applying Data Analytics to Sport Science and Human Performance",
    category: "Interdisciplinary Tech",
    description:
      "Ways to collect, analyze, and present sports-performance data with software.",
    sections: [
      {
        heading: "Begin with a question",
        paragraphs: [
          "Choose one question before collecting data—for example, how a training group’s attendance changes over a term. Define the measure, observation period, and useful comparison first; otherwise it is easy to collect numbers that do not answer anything.",
        ],
      },
      {
        heading: "Record consistent data",
        paragraphs: [
          "Use the same units and recording rules for every observation. Collect only what is needed, explain how it will be used, and protect personal or health-related information. Before comparing results, check missing values and unusual entries.",
        ],
      },
      {
        heading: "Explain what the data can show",
        paragraphs: [
          "Summarize with counts, averages, or changes over time, then use a chart that fits the question. State who the data represents and how it was collected; a pattern or association does not prove causation. Measures such as BMI are screening references, not individual diagnoses or complete assessments of fitness.",
        ],
      },
    ],
    takeaways: [
      "Decide what question the data should answer before collecting it.",
      "Use consistent measures and protect sensitive information.",
      "Show limitations; a trend is not proof of cause and effect.",
    ],
  },
] as const;
