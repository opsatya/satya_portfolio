export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

/** Wording follows the resume. Do not add claims that are not on it. */
export const experiences: ExperienceItem[] = [
  {
    id: "techechelons-sde1",
    role: "Software Development Engineer 1",
    company: "Techechelons Infosolutions Pvt. Ltd.",
    location: "Remote",
    period: "Sept 2026 – Present",
    startDate: "2026-09",
    endDate: "Present",
    isCurrent: true,
    summary:
      "Build and maintain Lektus, a production enterprise SaaS platform spanning intranet, CRM, recruitment, administration and candidate portals.",
    highlights: [
      "Contributed to 15+ full-stack modules within a 3-person development team, covering recruitment, leave and attendance, claims, HR policies, communications and employee helpdesk workflows.",
      "Develop REST APIs using Fastify and TypeScript, backed by PostgreSQL and Prisma, with Redis caching and AWS S3 file storage.",
      "Build responsive React interfaces and improve application behaviour, API efficiency and production reliability through debugging and targeted fixes.",
    ],
    stack: ["TypeScript", "Fastify", "PostgreSQL", "Prisma", "Redis", "AWS S3", "React"],
  },
  {
    id: "techechelons-intern",
    role: "Full-Stack Developer Intern",
    company: "Techechelons Infosolutions Pvt. Ltd.",
    location: "Remote",
    period: "Dec 2025 – Sept 2026",
    startDate: "2025-12",
    endDate: "2026-09",
    isCurrent: false,
    summary:
      "Developed frontend and backend features across a production application.",
    highlights: [],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
  },
];

export const education = {
  degree: "Master of Computer Applications (MCA)",
  institution: "Savitribai Phule Pune University",
  period: "2024 – 2026",
  location: "Pune, India",
  score: "CGPA 7.91 / 10",
};

export const achievements = [
  {
    title: "2nd Runner-Up, TalentFarm.ai Hackathon",
    issuer: "DYPDPU, Pune",
    project: "Cancerian Capital (Algorithmic Trading Platform)",
    summary:
      "Contributed to frontend development and backend integration for an algorithmic trading platform.",
  },
];
