export interface LinkItem {
  label: string;
  href: string;
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  description: string;
  highlights: string[];
  badge?: string;
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: LinkItem[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface DownloadItem {
  title: string;
  detail: string;
  file: string;
  primary?: boolean;
}

export const documentUrl = (file: string) =>
  `${import.meta.env.BASE_URL}documents/${file}`;

export const profile = {
  name: "Ta Minh Khang",
  role: "Software Developer",
  location: "Ho Chi Minh, Vietnam",
  email: "khangta67@gmail.com",
  phone: "0943213549",
  github: "https://github.com/Aquarius2301",
  intro:
    "Software developer working across .NET backends and React frontends, with a focus on secure APIs, clean architecture and AI-assisted products.",
  stats: [
    { value: "2+", label: "Years building products" },
    { value: "4", label: "Shipped projects" },
    { value: "8.5", label: "University GPA / 10" },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    company: "Act Brain Vietnam",
    location: "Ho Chi Minh",
    role: "Backend & Frontend Intern",
    period: "Jan 2024 – Apr 2024",
    highlights: [
      "Migrated a legacy enterprise system from Zend Framework to Laravel and React (TypeScript), improving codebase maintainability and development efficiency.",
      "Designed and developed secure, high-performance RESTful APIs using PHP to power front-end features.",
      "Built responsive, dynamic and reusable UI components with React and TypeScript to improve the user experience.",
      "Created and executed unit tests for core system logic, improving platform stability and reducing post-deployment bugs.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    school: "FPT University Can Tho",
    degree: "Practical AI Training Program",
    period: "2026",
    description: "Use AI tools to build software applications",
    highlights: [
      "Completed a Generative AI course, gaining hands-on experience with AI tools and their applications in software development.",
    ],
    badge: "Latest",
  },
  {
    school: "FPT University Can Tho",
    degree: "Bachelor of Science in Software Engineering",
    period: "2021 – 2025",
    description: "GPA: 8.5/10",
    highlights: [
      "Achieved Honorable Student in 7 semesters.",
      "Ranked in Top 5 students of the Software Engineering program (Spring 2023).",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Pomint",
    subtitle: "Lightweight Pomodoro Desktop Application",
    role: "Full-Stack Developer · Solo Project",
    period: "2026 – now",
    summary:
      "A lightweight desktop productivity app for focused work, built with Tauri 2, React and TypeScript.",
    highlights: [
      "Designed and developed a lightweight desktop productivity application using Tauri 2, React and TypeScript.",
      "Implemented customizable Pomodoro sessions, automatic work/break transitions, configurable long breaks and persistent settings with Zustand.",
      "Integrated native desktop notifications and sound alerts to improve focus session management.",
      "Configured GitHub Actions CI/CD workflows for Windows builds and release distribution, including installer and portable versions.",
    ],
    stack: ["Tauri 2", "React", "TypeScript", "Zustand", "GitHub Actions"],
    links: [
      { label: "Source", href: "https://github.com/Aquarius2301/Pomint" },
      {
        label: "Releases",
        href: "https://github.com/Aquarius2301/Pomint/releases",
      },
    ],
  },
  {
    title: "My Tarot Reader",
    subtitle: "AI-Assisted Tarot Reading Web Application",
    role: "Full-Stack Developer · Solo Project",
    period: "2026 – now",
    summary:
      "A full-stack AI-driven tarot reading app with personalized interpretations, secure auth and engagement features.",
    highlights: [
      "Built the application with .NET 8 Web API and React 19 (TypeScript), following Clean Architecture across Domain, Application, Infrastructure and API layers.",
      "Integrated Google Gemini to generate personalized tarot interpretations with support for upright and reversed cards.",
      "Implemented secure authentication with Google OAuth, HttpOnly cookies, device-bound refresh tokens and protected endpoints.",
      "Added daily card draws, Redis-based cooldown protection, 7-day check-in streaks, coin rewards and bilingual support.",
      "Deployed the backend on Render and the frontend on Vercel.",
    ],
    stack: [
      ".NET 8",
      "React 19",
      "TypeScript",
      "Clean Architecture",
      "Gemini",
      "OAuth 2.0",
      "Redis",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/Aquarius2301/My-Tarot-Reader",
      },
      { label: "Website", href: "https://mytarotreader.io.vn" },
    ],
  },
  {
    title: "AI Workspace",
    subtitle: "Team & Project Management Platform",
    role: "Full-Stack Developer · Solo Project",
    period: "2026",
    summary:
      "A Jira-like team and project management platform with role-based access control and live deployment.",
    highlights: [
      "Built on .NET 8 with Clean Architecture and CQRS, paired with React 19 (TypeScript).",
      "Used the Gemini API for workspace search and automated task management.",
      "Hardened authentication with JWT, HttpOnly cookies, refresh-token rotation, server-side session revocation and rate limiting.",
      "Delivered a drag-and-drop Kanban board backed by a TanStack Query data layer.",
    ],
    stack: [
      ".NET 8",
      "ASP.NET Core",
      "EF Core",
      "MediatR",
      "JWT",
      "React 19",
      "TanStack Query",
      "Ant Design",
      "Gemini API",
    ],
    links: [
      { label: "Source", href: "https://github.com/Aquarius2301/AI-Workspace" },
    ],
  },
  {
    title: "My Blog",
    subtitle: "Social Blogging Platform",
    role: "Full-Stack Developer · Solo Project",
    period: "2025 – 2026",
    summary:
      "A full-stack social blogging platform for multimedia posts, image uploads and real-time likes and comments.",
    highlights: [
      "Designed clean, layered ASP.NET Core RESTful APIs for scalable backend management.",
      "Secured authentication with a JWT access and refresh token mechanism.",
      "Built a Gemini API-powered module that interprets Tarot spreads with personalized insights.",
    ],
    stack: [
      "ASP.NET Core",
      "EF Core",
      "JWT",
      "React",
      "TanStack Query",
      "Gemini API",
    ],
    links: [
      {
        label: "Source",
        href: "https://github.com/Aquarius2301/MyBlog-System",
      },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      "English (Professional Working / Strong Reading & Writing)",
      "Vietnamese (Native)",
    ],
  },
  {
    title: "Backend",
    items: [
      "C#",
      ".NET 8",
      "ASP.NET Core Web API",
      "Entity Framework Core",
      "RESTful API",
      "SQL Server",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React 19",
      "TypeScript",
      "TanStack Query",
      "Ant Design",
      "HTML5/CSS3",
      "i18n",
      "Zustand",
    ],
  },
  {
    title: "Architecture & Security",
    items: [
      "Clean Architecture",
      "CQRS (MediatR)",
      "JWT Auth",
      "OAuth 2.0",
      "Rate Limiting",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "Postman", "VS Code", "Swagger", "Render", "Vercel"],
  },
];

export const certifications = [
  "Google Certified Gemini Educator (2026)",
  "Practical AI Training Program (2026)",
];

export const downloads: DownloadItem[] = [
  {
    title: "CV · Software Developer",
    detail: "PDF · Full resume, experience and skills",
    file: "CV_TaMinhKhang_SoftwareDeveloper.pdf",
    primary: true,
  },
  {
    title: "Google Certified Gemini Educator",
    detail: "PDF · Certificate · 2026",
    file: "GoogleCertificate.pdf",
  },
  {
    title: "Practical AI Training Program",
    detail: "PDF · Certificate · 2026",
    file: "PracticalAICertificate.pdf",
  },
];
