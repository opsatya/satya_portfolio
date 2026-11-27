import { cn } from "@/lib/utils";

/**
 * Abstract view of Lektus built only from what the resume states:
 * five portals, one Fastify + TypeScript API, PostgreSQL/Prisma, Redis, S3,
 * and the named module areas. No screenshots or internals of company work.
 */
const PORTALS = ["Intranet", "CRM", "Recruitment", "Administration", "Candidate"];
const MODULES = [
  "Recruitment",
  "Leave & attendance",
  "Claims",
  "HR policies",
  "Communications",
  "Employee helpdesk",
];
const STORES = [
  { name: "PostgreSQL", note: "via Prisma" },
  { name: "Redis", note: "caching" },
  { name: "AWS S3", note: "file storage" },
];

function Connector({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative mx-auto h-8 w-px bg-border", className)}>
      <span className="animate-travel absolute -left-[2px] top-0 size-[5px] rounded-full bg-accent" />
    </div>
  );
}

export function ModuleMap({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <figure
      className={cn(
        "dark relative flex h-full flex-col justify-center overflow-hidden rounded-xl bg-background p-5 text-foreground sm:p-8",
        className
      )}
    >
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative">
        <p className="text-eyebrow text-center text-muted-foreground">5 portals</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2">
          {PORTALS.map((p) => (
            <li
              key={p}
              className="rounded-md border border-border bg-surface px-3 py-1.5 text-[0.8125rem] font-medium"
            >
              {p}
            </li>
          ))}
        </ul>

        <Connector className="mt-3" />

        <div className="mx-auto max-w-md rounded-lg border border-accent/40 bg-accent-subtle/40 px-4 py-3 text-center">
          <p className="font-mono text-[0.8125rem] font-medium text-accent-text">REST API</p>
          <p className="text-sm text-foreground">Fastify · TypeScript</p>
        </div>

        <Connector />

        <ul className="mx-auto grid max-w-md grid-cols-3 gap-2">
          {STORES.map((s) => (
            <li key={s.name} className="rounded-lg border border-border bg-surface px-2 py-2.5 text-center">
              <p className="text-[0.8125rem] font-medium">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.note}</p>
            </li>
          ))}
        </ul>

        {!compact && (
          <div className="mt-8 border-t border-border pt-5">
            <p className="text-eyebrow text-muted-foreground">15+ modules, including</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
              {MODULES.map((m) => (
                <li key={m} className="flex items-center gap-2">
                  <span aria-hidden className="size-1 rounded-full bg-accent" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <figcaption className="sr-only">
        Lektus: intranet, CRM, recruitment, administration and candidate portals served by one
        Fastify and TypeScript REST API, backed by PostgreSQL via Prisma, Redis caching and AWS S3
        file storage.
      </figcaption>
    </figure>
  );
}
