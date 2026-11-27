import { ArrowUpRight } from "lucide-react";

import type { CommitEntry } from "@/content/commit-snapshot";
import { formatRelativeTime } from "@/lib/commits";
import { cn } from "@/lib/utils";

const typeTone: Record<string, string> = {
  feat: "text-accent-text",
  fix: "text-warn",
  perf: "text-accent-text",
  refactor: "text-muted-foreground",
  docs: "text-muted-foreground",
  chore: "text-muted-foreground",
};

/** A commit log: date · project · conventional message. Rows link only to real commit URLs. */
export function CommitFeed({ commits, className }: { commits: CommitEntry[]; className?: string }) {
  return (
    <ol aria-label="Recent commits" className={cn("border-b border-border", className)}>
      {commits.map((c, i) => {
        const linkable = c.url?.includes("/commit/");
        const body = (
          <>
            <time dateTime={c.date} className="font-mono text-xs text-muted-foreground">
              {formatRelativeTime(c.date)}
            </time>
            <span className="text-sm font-medium">{c.project}</span>
            <p className="col-span-2 font-mono text-[0.8125rem] leading-relaxed text-foreground/85 sm:col-span-1">
              {c.type && (
                <span className={typeTone[c.type] ?? "text-muted-foreground"}>
                  {c.type}
                  {c.scope && <span className="text-muted-foreground">({c.scope})</span>}
                  {": "}
                </span>
              )}
              {c.cleanMessage || c.message}
            </p>
            {linkable && (
              <ArrowUpRight
                aria-hidden
                className="hidden size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground sm:block"
              />
            )}
          </>
        );
        const rowClass =
          "grid grid-cols-[5.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-border py-4 sm:grid-cols-[6rem_9.5rem_1fr_1rem] sm:gap-x-6";
        return (
          <li key={`${c.hash}-${i}`}>
            {linkable ? (
              <a href={c.url} target="_blank" rel="noreferrer" className={cn("group", rowClass)}>
                {body}
              </a>
            ) : (
              <div className={rowClass}>{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
