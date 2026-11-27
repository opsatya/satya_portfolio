import { cn } from "@/lib/utils";

/**
 * An illustrative request moving through the stack Satyajeet works in.
 * Labelled as illustrative: no timings or numbers that could read as measurements.
 * Lines appear with CSS animation delays only (no client JS); reduced motion shows all at once.
 */
const LINES: { tool: string; text: string; done?: boolean }[] = [
  { tool: "zod", text: "request body validated", done: true },
  { tool: "jwt", text: "token and role checked", done: true },
  { tool: "redis", text: "policy read from cache", done: true },
  { tool: "prisma", text: "leaveRequest.create()", done: true },
  { tool: "s3", text: "attachment stored", done: true },
  { tool: "bullmq", text: "notify-approver job queued", done: true },
];

const STEP = 0.32;
const START = 0.5;

export function RequestTrace({ className }: { className?: string }) {
  return (
    <figure className={cn("w-full", className)}>
      <div className="dark overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-[0_30px_80px_-30px_rgb(0_0_0/0.45)]">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <p className="font-mono text-xs text-muted-foreground">api · request.log</p>
          <span aria-hidden className="w-10" />
        </div>

        <div className="space-y-2.5 p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
          <p className="animate-line text-foreground" style={{ animationDelay: `${START - 0.25}s` }}>
            <span className="text-accent-text">→</span> POST /v1/leave-requests
          </p>

          <ol className="space-y-2 border-l border-border pl-4">
            {LINES.map((l, i) => (
              <li
                key={l.tool}
                className="animate-line grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-2 sm:grid-cols-[4.25rem_1fr_auto]"
                style={{ animationDelay: `${START + i * STEP}s` }}
              >
                <span className="text-muted-foreground">{l.tool}</span>
                <span className="truncate text-foreground/90">{l.text}</span>
                {l.done && <span className="text-accent-text" aria-label="done">✓</span>}
              </li>
            ))}
          </ol>

          <p
            className="animate-line text-foreground"
            style={{ animationDelay: `${START + LINES.length * STEP}s` }}
          >
            <span className="text-accent-text">←</span> 201 Created
            <span aria-hidden className="animate-caret ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.15em] bg-accent" />
          </p>
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-xs text-muted-foreground">
        Illustrative: one request through the stack I work in every day.
      </figcaption>
    </figure>
  );
}
