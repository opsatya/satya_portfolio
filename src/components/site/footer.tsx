import { ArrowUpRight } from "lucide-react";

import { CopyEmailButton } from "@/components/site/copy-email-button";
import { Container } from "@/components/site/primitives";
import { PuneTime } from "@/components/site/pune-time";
import { siteConfig } from "@/content/site";

const LINKS = [
  { label: "GitHub", href: siteConfig.github },
  { label: "LinkedIn", href: siteConfig.linkedin },
  { label: "Resume", href: siteConfig.resumeUrl },
];

export function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="dark bg-background text-foreground">
      <Container className="section-y pb-0!">
        <p className="text-eyebrow flex items-center gap-2 text-muted-foreground">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          Contact
        </p>

        <h2 id="contact-title" className="text-display mt-6 max-w-4xl">
          Let&apos;s build something <span className="text-muted-foreground">solid.</span>
        </h2>

        <p className="text-lead mt-8 max-w-xl text-muted-foreground">
          Happy to talk about backend roles, SaaS systems or a project you&apos;re working on. Email is
          the fastest way to reach me.
        </p>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 lg:flex-row lg:items-center lg:justify-between">
          <a
            href={`mailto:${siteConfig.email}`}
            className="group inline-flex min-w-0 items-center gap-3 text-[clamp(1.25rem,3.2vw,2.5rem)] font-semibold tracking-[-0.03em] break-all transition-colors hover:text-accent-text"
          >
            {siteConfig.email}
            <ArrowUpRight className="size-[0.8em] shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
          <CopyEmailButton variant="outline" size="lg" className="self-start lg:self-auto" />
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-border py-8 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:gap-6">
            <PuneTime />
            <span>© {new Date().getFullYear()} {siteConfig.name}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
