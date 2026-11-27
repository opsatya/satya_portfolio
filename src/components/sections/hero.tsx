import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { RequestTrace } from "@/components/sections/request-trace";
import { Button } from "@/components/ui/button";
import type { CommitEntry } from "@/content/commit-snapshot";
import { siteConfig } from "@/content/site";
import { formatRelativeTime } from "@/lib/commits";

const HEADLINE = [
  { text: "I build the backend", muted: false },
  { text: "that SaaS runs on.", muted: true },
];

export function HeroSection({ latestCommit }: { latestCommit?: CommitEntry }) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_75%_35%,black,transparent_65%)]"
      />

      <Container className="pt-10 sm:pt-16 lg:pt-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-eyebrow text-foreground">{siteConfig.name}</p>
          <span aria-hidden className="hidden h-px w-8 bg-border sm:block" />
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            SDE 1 at Techechelons · {siteConfig.location}
          </p>
        </div>

        <h1 id="hero-title" className="text-display mt-10 sm:mt-12">
          {HEADLINE.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.08em]">
              <span
                className={`animate-rise block ${line.muted ? "text-muted-foreground" : ""}`}
                style={{ animationDelay: `${i * 110}ms` }}
              >
                {line.text}
              </span>
            </span>
          ))}
        </h1>
      </Container>

      <Container className="grid gap-14 pt-10 pb-16 lg:grid-cols-12 lg:items-start lg:gap-12 lg:pt-14 lg:pb-24">
        <Reveal delay={0.25} y={12} className="lg:col-span-5">
          <p className="text-lead max-w-xl text-muted-foreground">
            Software Development Engineer working across TypeScript, Node.js,
            Fastify, PostgreSQL, Redis and AWS, shipping production modules for
            an enterprise SaaS platform.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild size="lg">
              <Link href="#work">
                View work
                <ArrowDown className="transition-transform duration-300 group-hover/button:translate-y-0.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#contact">Get in touch</Link>
            </Button>
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center justify-center gap-1.5 px-3 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              resume.pdf
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15} y={20} className="lg:col-span-6 lg:col-start-7">
          <RequestTrace />
        </Reveal>
      </Container>

      {latestCommit && (
        <Container className="pb-12 md:pb-16">
          <a
            href={latestCommit.url}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col gap-2 border-t border-border pt-5 text-sm sm:flex-row sm:items-center sm:gap-6"
          >
            <span className="text-eyebrow flex shrink-0 items-center gap-2 text-muted-foreground">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              Latest commit
            </span>
            <span className="min-w-0 flex-1 truncate font-mono text-[0.8125rem] text-foreground/80 transition-colors group-hover:text-foreground">
              <span className="text-muted-foreground">
                {latestCommit.project} ·{" "}
              </span>
              {latestCommit.message}
            </span>
            <span className="shrink-0 font-mono text-xs text-muted-foreground">
              {formatRelativeTime(latestCommit.date)}
            </span>
          </a>
        </Container>
      )}
    </section>
  );
}
