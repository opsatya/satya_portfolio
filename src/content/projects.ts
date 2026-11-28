/**
 * Project content. Every claim here must trace to the resume, the project's
 * repository, or its live site. No invented metrics, users or results.
 *
 * Sources:
 *  - Lektus: resume only (company work, no screenshots or internals).
 *  - Xumo Fitness: projects/xumo/web and xumo-six.vercel.app.
 *  - LocalKart: projects/localKart (api/package.json: Express 4, Mongoose 8,
 *    Agenda, @socket.io/redis-adapter, Zod; app/: customer, shopkeeper, admin).
 *  - WebVitels: projects/webvitels/web (build log, enquiry route, rate limit).
 *  - CinemaSync: projects/cinemaSync-main (README, ARCHITECTURE.md, git log).
 *  - Cancerian Capital: projects/algorthim_trading (git log) + resume.
 *  - LegalBridge: projects/legalBridge (api/).
 */

export type ProjectMedia =
  /** Screenshot shown inside a browser window on a tinted backdrop. */
  | { kind: "browser"; src: string; alt: string; backdrop: string; mobileSrc?: string; mobileAlt?: string }
  /** Artwork that fills its frame. */
  | { kind: "fill"; src: string; alt: string; position?: string }
  /** A text-led work-in-progress preview. */
  | { kind: "coming-soon"; title: string; label: string }
  /** No public screens: render a diagram instead. */
  | { kind: "diagram"; alt: string }
  | { kind: "none" };

export interface Project {
  slug: string;
  title: string;
  type: string;
  year: string;
  role: string;
  team: string;
  status: "Live" | "In production" | "In build" | "Prototype";
  stack: string[];
  summary: string;
  problem: string;
  whatIBuilt: string[];
  engineeringNotes: string[];
  outcome: string;
  links: {
    live?: string;
    github?: string;
    research?: string;
    isPrivate?: boolean;
  };
  media: ProjectMedia;
  featured: boolean;
  index: string;
}

export const projects: Project[] = [
  {
    slug: "lektus",
    title: "Lektus",
    type: "Enterprise SaaS · Company work",
    year: "2026 – Present",
    role: "Software Development Engineer 1",
    team: "3-person development team",
    status: "In production",
    stack: ["Fastify", "TypeScript", "PostgreSQL", "Prisma", "Redis", "AWS S3", "React"],
    summary:
      "A production enterprise SaaS platform spanning intranet, CRM, recruitment, administration and candidate portals.",
    problem:
      "One platform for an organisation's people, hiring and administration work, with a separate portal for each audience: employees, recruiters, administrators and candidates.",
    whatIBuilt: [
      "Contributed to 15+ full-stack modules, covering recruitment, leave and attendance, claims, HR policies, communications and employee helpdesk workflows.",
      "Develop REST APIs with Fastify and TypeScript, backed by PostgreSQL and Prisma.",
      "Build responsive React interfaces for the platform's portals.",
      "Improve application behaviour, API efficiency and production reliability through debugging and targeted fixes.",
    ],
    engineeringNotes: [
      "Fastify and TypeScript for the REST API layer.",
      "PostgreSQL with Prisma for data access.",
      "Redis caching in front of the database.",
      "AWS S3 for file storage.",
    ],
    outcome: "Running in production. Built and maintained by a 3-person development team.",
    links: { isPrivate: true },
    media: { kind: "diagram", alt: "Diagram of the Lektus platform: five portals served by one Fastify API" },
    featured: true,
    index: "01",
  },
  {
    slug: "xumo",
    title: "Xumo Fitness",
    type: "Personal project · Fitness website",
    year: "2026",
    role: "Design and development",
    team: "Personal project",
    status: "Live",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    summary:
      "A new website for a personal training studio in Vishrantwadi, Pune: program discovery, Google review proof and a goal-based enquiry flow that hands off to WhatsApp.",
    problem:
      "The studio's previous site was a dated template that didn't show the quality of the business or make it obvious how to get in touch.",
    whatIBuilt: [
      "An editorial homepage with program discovery and the studio's Google rating up front.",
      "A goal-based enquiry flow that hands off to WhatsApp with the visitor's goal already filled in.",
      "A blog and contact page in the same design system.",
      "Motion that respects reduced-motion settings.",
    ],
    engineeringNotes: [
      "Next.js App Router with Server Components by default; client components only where interaction needs them.",
      "Tailwind CSS v4 with CSS-first design tokens.",
      "Responsive images through next/image.",
    ],
    outcome: "Live at xumo-six.vercel.app.",
    links: { live: "https://xumo-six.vercel.app/" },
    media: {
      kind: "browser",
      src: "/work/xumo-home.png",
      alt: "Xumo Fitness homepage with the headline Train with purpose over a dark gym photograph",
      backdrop: "#E9E3DC",
      mobileSrc: "/work/xumo-mobile.png",
      mobileAlt: "Xumo Fitness homepage on a phone",
    },
    featured: false,
    index: "02",
  },
  {
    slug: "localkart",
    title: "LocalKart",
    type: "Own product · Mobile apps and API",
    year: "2026",
    role: "API, apps and admin",
    team: "Personal product",
    status: "In build",
    stack: ["Express", "TypeScript", "MongoDB", "Socket.IO", "Redis", "Agenda", "Expo", "Zod"],
    summary:
      "Hyperlocal commerce: customers post what they need, nearby shops send offers, and one tap turns an offer into an order.",
    problem:
      "Neighbourhood shops have no simple way to answer what customers nearby want right now.",
    whatIBuilt: [
      "A pnpm monorepo with an Express API, a React admin dashboard and Expo mobile apps for customers and shopkeepers.",
      "Location-based shop discovery, product catalogues and order management on MongoDB.",
      "Requests broadcast to nearby shops and expire after 15 minutes, scheduled with Agenda background jobs.",
      "Real-time updates to shopkeepers over Socket.IO with a Redis adapter.",
    ],
    engineeringNotes: [
      "Express 4 and Mongoose 8, written in TypeScript.",
      "Zod schemas validate input at the API boundary.",
      "Shared contracts and mobile UI live in workspace packages.",
    ],
    outcome: "In active development. Customer, shopkeeper and admin apps share one API.",
    links: { github: "https://github.com/opsatya/localKart" },
    media: {
      kind: "fill",
      src: "/work/localkart-hero.png",
      alt: "Illustrated neighbourhood of local shops connected by LocalKart",
      position: "50% 50%",
    },
    featured: true,
    index: "03",
  },
  {
    slug: "webvitels",
    title: "WebVitels",
    type: "Studio website",
    year: "2026",
    role: "Design and development",
    team: "WebVitels",
    status: "In build",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Sheets"],
    summary:
      "The site for our product studio in Pune, with a public log of real commits from our repositories and an enquiry pipeline into Google Sheets.",
    problem:
      "A studio site has to prove the team ships, not just say it.",
    whatIBuilt: [
      "An editorial Next.js site presenting services, our own products and selected work.",
      "A build log of real commit messages from our project repositories.",
      "An enquiry form that writes to Google Sheets, with server-side rate limiting and a honeypot field.",
    ],
    engineeringNotes: [
      "Server Components by default; motion through one shared reveal component.",
      "Rate limiting and validation on the enquiry route rather than a third-party CAPTCHA.",
    ],
    outcome: "Built and in final review before launch.",
    links: {},
    media: {
      kind: "browser",
      src: "/work/webvitels-home.png",
      alt: "WebVitels homepage with the headline Software built to grow your business",
      backdrop: "#DDE6E1",
    },
    featured: true,
    index: "04",
  },
  {
    slug: "cinemasync",
    title: "CinemaSync",
    type: "Real-time web app",
    year: "2026",
    role: "Full-stack developer",
    team: "Personal project",
    status: "Prototype",
    stack: ["React", "Socket.IO", "MongoDB", "Firebase Auth", "Google Drive API"],
    summary:
      "Watch parties where playback, playlists and chat stay in sync for everyone in the room.",
    problem:
      "Watching something together remotely usually means counting down to press play and chatting in a different app.",
    whatIBuilt: [
      "Rooms with synchronised playback, live chat and room-based session management.",
      "React front end integrated with a Flask/Python backend, MongoDB, Firebase Authentication and the Google Drive API over Socket.IO.",
      "A later migration of the backend to Node and Express, with client tests added.",
    ],
    engineeringNotes: [
      "Socket.IO rooms carry play, pause, seek and chat events.",
      "Firebase Authentication on the client.",
    ],
    outcome: "Working prototype with backend and client test suites.",
    links: { github: "https://github.com/opsatya/cinemaSync" },
    media: {
      kind: "browser",
      src: "/work/screen5.png",
      alt: "CinemaSync home screen with a room code field and a Join room button",
      backdrop: "#E4E0EE",
    },
    featured: true,
    index: "05",
  },
  {
    slug: "cancerian-capital",
    title: "Cancerian Capital",
    type: "Hackathon · Algorithmic trading",
    year: "2025",
    role: "Frontend and backend integration",
    team: "Hackathon team",
    status: "Prototype",
    stack: ["React", "Flask", "Socket.IO", "MongoDB", "Clerk"],
    summary:
      "An algorithmic trading platform built at the TalentFarm.ai hackathon at DYPDPU, where the team placed 2nd runner-up.",
    problem:
      "A hackathon brief: put algorithmic trading behind an interface people can actually use.",
    whatIBuilt: [
      "Frontend development and backend integration for the platform.",
      "Live chat over Socket.IO, later secured with Clerk authentication and persisted in MongoDB.",
    ],
    engineeringNotes: [
      "Socket contract aligned between the React client and Flask events.",
      "Authenticated Socket.IO connections.",
    ],
    outcome: "2nd Runner-Up, TalentFarm.ai Hackathon, DYPDPU.",
    links: {
      live: "https://algorthim-trading.vercel.app/",
      github: "https://github.com/opsatya/algorthim_trading",
    },
    media: {
      kind: "browser",
      src: "/work/screen2.png",
      alt: "Cancerian Capital landing page with a large gradient wordmark",
      backdrop: "#DFE2EF",
    },
    featured: false,
    index: "06",
  },
  {
    slug: "legalbridge",
    title: "LegalBridge",
    type: "AI · Legal technology research",
    year: "2026",
    role: "Full-stack developer and researcher",
    team: "Personal project",
    status: "In build",
    stack: ["Fastify", "TypeScript", "Prisma", "PostgreSQL", "Docker", "NLP"],
    summary:
      "An AI-powered legal transparency platform that gives clients real-time case visibility and helps lawyers manage repetitive legal work.",
    problem:
      "Clients have difficulty tracking hearings and case documents, while lawyers spend significant time on repetitive research, status updates and document management.",
    whatIBuilt: [
      "A role-based API for administrators, lawyers and clients.",
      "A case-status foundation for hearings, documents and client updates.",
      "A feasibility and system-design research paper documenting the proposed platform, architecture and research direction.",
    ],
    engineeringNotes: [
      "Fastify and TypeScript with Prisma on PostgreSQL.",
      "Dockerised development environment.",
      "The architecture and product feasibility are documented in an accompanying research paper.",
    ],
    outcome:
      "In development. The research paper is currently in progress and is planned for academic submission.",
    links: { research: "/work/legalbridge-research.pdf" },
    media: {
      kind: "coming-soon",
      title: "LegalBridge",
      label: "Research paper - coming soon",
    },
    featured: false,
    index: "07",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const alsoBuiltProjects = projects.filter((p) => !p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
