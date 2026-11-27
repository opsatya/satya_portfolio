const CONVENTIONAL_REGEX = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(?:\(([^)]+)\))?:\s*(.+)$/i;

type CommitType = "feat" | "fix" | "refactor" | "perf" | "chore" | "docs";

/** Splits "feat(api): message" into type, scope and message. Non-conventional messages get no type. */
export function parseCommitMessage(raw: string): {
  type?: CommitType;
  scope?: string;
  cleanMessage: string;
} {
  const match = raw.match(CONVENTIONAL_REGEX);
  if (!match) return { cleanMessage: raw };

  const rawType = match[1].toLowerCase();
  const known: CommitType[] = ["feat", "fix", "refactor", "perf", "chore", "docs"];
  return {
    type: known.includes(rawType as CommitType) ? (rawType as CommitType) : "chore",
    scope: match[2]?.trim(),
    cleanMessage: match[3]?.trim() || raw,
  };
}

/**
 * Keeps the public feed readable and safe: drops merges, "init"-style one-word
 * messages, housekeeping (gitignore, lockfiles) and anything that mentions secrets.
 */
const NOISE = [
  /^merge\b/i,
  /^(init|initial commit|first commit|wip|update|updates|done|test|minor)\.?$/i,
  /\.gitignore|lock ?file|\.lock\b|package-lock|pnpm-lock/i,
  /\breadme\b/i,
  /credential|secret|password|api[_ -]?key|token|\.env\b/i,
];

export function isMeaningfulCommit(message: string): boolean {
  const firstLine = message.split("\n")[0].trim();
  if (firstLine.length < 16) return false;
  if (NOISE.some((re) => re.test(firstLine))) return false;
  // "Update foo.py"-style messages say nothing about the change.
  if (/^update\s+\S+\.\w+$/i.test(firstLine)) return false;
  // Conventional commits always pass; free-form ones must read like a sentence.
  if (CONVENTIONAL_REGEX.test(firstLine)) return true;
  return /^[A-Z]/.test(firstLine) && firstLine.split(/\s+/).length >= 4;
}

export function formatRelativeTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 30) {
      return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    }
    if (diffDays > 0) {
      return `${diffDays}d ago`;
    }
    if (diffHours > 0) {
      return `${diffHours}h ago`;
    }
    const diffMins = Math.floor(diffMs / (1000 * 60));
    return diffMins > 0 ? `${diffMins}m ago` : "just now";
  } catch {
    return "recently";
  }
}
