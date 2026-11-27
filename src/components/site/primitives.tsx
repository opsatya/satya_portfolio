import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-10", className)}
      {...props}
    />
  );
}

type Tone = "default" | "inverted" | "subtle" | "surface";

const toneClass: Record<Tone, string> = {
  default: "bg-background text-foreground",
  inverted: "dark bg-background text-foreground",
  subtle: "bg-surface-subtle text-foreground",
  surface: "bg-surface text-foreground",
};

export function Section({
  tone = "default",
  spacing = true,
  className,
  ...props
}: ComponentProps<"section"> & { tone?: Tone; spacing?: boolean }) {
  return (
    <section
      className={cn("relative w-full", toneClass[tone], spacing && "section-y", className)}
      {...props}
    />
  );
}

/** Mono label. With `index`, renders "02 —— Selected work". */
export function Eyebrow({
  children,
  index,
  className,
}: {
  children?: ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <p className={cn("text-eyebrow flex items-center gap-3 text-muted-foreground", className)}>
      {index && <span className="text-accent-text">{index}</span>}
      {index && children && <span aria-hidden className="h-px w-6 bg-current opacity-40" />}
      {children}
    </p>
  );
}

/**
 * One way to open every section: eyebrow, title, optional description, and an
 * optional `aside` (a link or note) that sits opposite the title on large screens.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  aside,
  id,
  className,
  as: Heading = "h2",
}: {
  index?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        aside && "lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className
      )}
    >
      <div className="flex max-w-3xl flex-col gap-5">
        {(eyebrow || index) &&
          (typeof eyebrow === "string" || !eyebrow ? (
            <Eyebrow index={index}>{eyebrow}</Eyebrow>
          ) : (
            eyebrow
          ))}
        <Heading id={id} className="text-section text-foreground">
          {title}
        </Heading>
        {description && (
          <p className="text-lead max-w-xl text-muted-foreground">{description}</p>
        )}
      </div>
      {aside && <div className="shrink-0 lg:pb-2">{aside}</div>}
    </div>
  );
}

export function Tag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border px-2.5 py-1 text-[0.8125rem] text-muted-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}

export function ArrowLink({
  href,
  children,
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const isExternal = external || href.startsWith("http") || href.endsWith(".pdf");
  const content = (
    <>
      <span className="relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-current after:transition-all after:duration-200 group-hover:after:w-full">
        {children}
      </span>
      <ArrowUpRight className="size-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );

  const classes = cn(
    "group inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
    className
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function MetaRow({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 border-t border-border pt-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4",
        className
      )}
    >
      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <div className="text-sm font-medium text-foreground">{children}</div>
    </div>
  );
}

export function DiagonalPattern({
  className,
  patternOpacity = 0.08,
}: {
  className?: string;
  patternOpacity?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
      style={{
        backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
        opacity: patternOpacity,
      }}
    />
  );
}

export function Noise({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#80808015_1px,transparent_1px)] [background-size:16px_16px] opacity-40",
        className
      )}
    />
  );
}
