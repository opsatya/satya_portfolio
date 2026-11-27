export interface SkillGroup {
  category: string;
  skills: string[];
}

/** From the resume's Technical Skills, plus Next.js (shown by the Xumo and WebVitels builds). */
export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    skills: ["Node.js", "Fastify", "Express.js", "REST APIs", "Prisma ORM", "Zod", "JWT", "RBAC", "BullMQ", "Socket.IO"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Redux Toolkit", "Vite", "Tailwind CSS", "Material UI", "Formik", "Axios"],
  },
  {
    category: "Data",
    skills: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS EC2", "AWS S3", "Docker", "Linux", "Nginx", "Git", "GitHub Actions", "PM2"],
  },
  {
    category: "Languages",
    skills: ["TypeScript", "JavaScript", "Java"],
  },
];

export const marqueeSkills = [
  "TypeScript",
  "Node.js",
  "Fastify",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "AWS",
  "Next.js",
  "React",
  "Docker",
  "Socket.IO",
  "Zod",
  "MongoDB",
  "Linux",
];
