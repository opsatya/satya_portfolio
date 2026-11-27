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

/**
 * Verbatim commit messages from the project repositories (git log, Sep-Oct 2026),
 * used when the GitHub API can't supply enough public commits (LocalKart is private).
 * No hashes are stored, so these rows are not linked to individual commits.
 */
export const commitSnapshot: CommitEntry[] = [
  {
    project: "LocalKart",
    repo: "opsatya/localKart",
    hash: "",
    date: "2026-10-24T12:00:00Z",
    message: "feat(api): customer-readable delivery code on order detail",
    url: "https://github.com/opsatya/localKart",
    type: "feat",
    scope: "api",
    cleanMessage: "customer-readable delivery code on order detail",
  },
  {
    project: "LocalKart",
    repo: "opsatya/localKart",
    hash: "",
    date: "2026-10-24T12:00:00Z",
    message: "feat(customer): order tracking timeline, orders and requests tabs, reorder",
    url: "https://github.com/opsatya/localKart",
    type: "feat",
    scope: "customer",
    cleanMessage: "order tracking timeline, orders and requests tabs, reorder",
  },
  {
    project: "LocalKart",
    repo: "opsatya/localKart",
    hash: "",
    date: "2026-10-24T12:00:00Z",
    message: "fix(customer): remaining contrast fixes (placeholder, danger tint, marigold on tint)",
    url: "https://github.com/opsatya/localKart",
    type: "fix",
    scope: "customer",
    cleanMessage: "remaining contrast fixes (placeholder, danger tint, marigold on tint)",
  },
  {
    project: "LocalKart",
    repo: "opsatya/localKart",
    hash: "",
    date: "2026-10-24T12:00:00Z",
    message: "feat(customer): onboarding, location rationale, account deletion",
    url: "https://github.com/opsatya/localKart",
    type: "feat",
    scope: "customer",
    cleanMessage: "onboarding, location rationale, account deletion",
  },
  {
    project: "CinemaSync",
    repo: "opsatya/cinemaSync",
    hash: "",
    date: "2026-10-02T12:00:00Z",
    message: "Fix critical playlist bugs and add missing dev test dependencies",
    url: "https://github.com/opsatya/cinemaSync",
  },
  {
    project: "Cancerian Capital",
    repo: "opsatya/algorthim_trading",
    hash: "",
    date: "2026-10-01T12:00:00Z",
    message: "Fix ChatInterface socket contract to match Flask events",
    url: "https://github.com/opsatya/algorthim_trading",
  },
  {
    project: "Cancerian Capital",
    repo: "opsatya/algorthim_trading",
    hash: "",
    date: "2026-09-30T12:00:00Z",
    message: "Require Clerk auth on Socket.IO connections and persist live chat",
    url: "https://github.com/opsatya/algorthim_trading",
  },
  {
    project: "CinemaSync",
    repo: "opsatya/cinemaSync",
    hash: "",
    date: "2026-09-30T12:00:00Z",
    message: "Migrate backend to Node/Express server, add client tests",
    url: "https://github.com/opsatya/cinemaSync",
  },
];
