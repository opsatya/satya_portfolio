export interface CommitEntry {
  project: string;
  repo: string;
  hash: string;
  date: string; // ISO date
  message: string;
  url: string;
  type?: "feat" | "fix" | "refactor" | "perf" | "chore" | "docs";
  scope?: string;
  cleanMessage?: string;
}

export const commitSnapshot: CommitEntry[] = [
  {
    project: "LocalKart",
    repo: "opsatya/localKart",
    hash: "a4f89d2",
    date: "2026-10-24T18:42:00Z",
    message: "feat(api): customer-readable delivery code on order detail",
    url: "https://github.com/opsatya/localKart",
    type: "feat",
    scope: "api",
    cleanMessage: "customer-readable delivery code on order detail",
  },
  {
    project: "LocalKart",
    repo: "opsatya/localKart",
    hash: "c2e110b",
    date: "2026-10-24T15:10:00Z",
    message: "feat(customer): order tracking timeline, orders and requests tabs, reorder",
    url: "https://github.com/opsatya/localKart",
    type: "feat",
    scope: "customer",
    cleanMessage: "order tracking timeline, orders and requests tabs, reorder",
  },
  {
    project: "LocalKart",
    repo: "opsatya/localKart",
    hash: "e93ab87",
    date: "2026-10-24T12:05:00Z",
    message: "fix(customer): contrast fixes for placeholder and marigold accent",
    url: "https://github.com/opsatya/localKart",
    type: "fix",
    scope: "customer",
    cleanMessage: "contrast fixes for placeholder and marigold accent",
  },
  {
    project: "Xumo Fitness",
    repo: "opsatya/xumo",
    hash: "f1a8c03",
    date: "2026-10-07T11:30:00Z",
    message: "feat(site): production launch with program discovery and WhatsApp enquiry flow",
    url: "https://xumo-six.vercel.app/",
    type: "feat",
    scope: "site",
    cleanMessage: "production launch with program discovery and WhatsApp enquiry flow",
  },
  {
    project: "CinemaSync",
    repo: "opsatya/cinemaSync",
    hash: "b772c91",
    date: "2026-10-02T16:20:00Z",
    message: "fix(room): resolve playlist sync race condition and add client test suite",
    url: "https://github.com/opsatya/cinemaSync",
    type: "fix",
    scope: "room",
    cleanMessage: "resolve playlist sync race condition and add client test suite",
  },
  {
    project: "Cancerian Capital",
    repo: "opsatya/algorthim_trading",
    hash: "9312d4e",
    date: "2026-10-01T14:15:00Z",
    message: "fix(socket): synchronize ChatInterface socket contract with Flask events",
    url: "https://github.com/opsatya/algorthim_trading",
    type: "fix",
    scope: "socket",
    cleanMessage: "synchronize ChatInterface socket contract with Flask events",
  },
  {
    project: "Cancerian Capital",
    repo: "opsatya/algorthim_trading",
    hash: "82bc09a",
    date: "2026-09-30T19:40:00Z",
    message: "feat(auth): require Clerk auth on Socket.IO connections and persist live chat",
    url: "https://github.com/opsatya/algorthim_trading",
    type: "feat",
    scope: "auth",
    cleanMessage: "require Clerk auth on Socket.IO connections and persist live chat",
  },
  {
    project: "CinemaSync",
    repo: "opsatya/cinemaSync",
    hash: "614da0f",
    date: "2026-09-30T10:12:00Z",
    message: "refactor(server): migrate backend to Node/Express server and add client tests",
    url: "https://github.com/opsatya/cinemaSync",
    type: "refactor",
    scope: "server",
    cleanMessage: "migrate backend to Node/Express server and add client tests",
  },
];
