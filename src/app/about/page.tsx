import type { Metadata } from "next";
import Image from "next/image";

import { Container, Section, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { achievements, education, experiences } from "@/content/experience";
import { siteConfig } from "@/content/site";
import { skillGroups } from "@/content/skills";

export const metadata: Metadata = {
  title: "About",
  description:
    "Satyajeet Singh is a Software Development Engineer in Pune building production SaaS with TypeScript, Node.js, Fastify and PostgreSQL.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Section spacing={false} className="pt-10 pb-20 sm:pt-16 md:pb-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading as="h1" eyebrow="About" title="Backend-focused, full-stack when it counts." />
            <div className="text-lead mt-10 max-w-2xl space-y-6">
              <p>
                I&apos;m a Software Development Engineer at Techechelons Infosolutions, where I build
                and maintain Lektus, a production enterprise SaaS platform spanning intranet, CRM,
                recruitment, administration and candidate portals.
              </p>
              <p className="text-muted-foreground">
                Most of my work is on the backend: REST APIs with Fastify and TypeScript, PostgreSQL
                and Prisma, Redis caching and S3 file storage. I build the React interfaces that sit
                on top of them too, and spend a fair share of time debugging and making production
                more reliable.
              </p>
              <p className="text-muted-foreground">
                Outside work I build my own products, like LocalKart, and real-time side projects
                like CinemaSync. I finished my MCA at Savitribai Phule Pune University in 2026.
              </p>
            </div>
          </div>

          <Reveal y={20} className="lg:col-span-4 lg:col-start-9">
            <figure className="rounded-xl border border-border bg-surface p-3">
              <Image
                src="/images/satya.jpeg"
                alt="Pixel-art portrait of Satyajeet Singh"
                width={640}
                height={640}
                priority
                sizes="(min-width: 1024px) 26rem, 100vw"
                className="pixelated aspect-square w-full rounded-lg"
              />
              <figcaption className="flex items-center justify-between px-1 pt-3 font-mono text-xs text-muted-foreground">
                <span>{siteConfig.name}</span>
                <span>{siteConfig.location}</span>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="timeline-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 id="timeline-title" className="text-eyebrow text-muted-foreground lg:col-span-3">
            Experience
          </h2>
          <ol className="space-y-14 lg:col-span-9">
            {experiences.map((job) => (
              <li key={job.id} className="grid gap-4 border-t border-border pt-6 md:grid-cols-9 md:gap-8">
                <div className="md:col-span-3">
                  <p className="font-mono text-xs text-muted-foreground">{job.period}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em]">{job.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{job.company}</p>
                </div>
                <div className="md:col-span-6">
                  <p>{job.summary}</p>
                  {job.highlights.length > 0 && (
                    <ul className="mt-4 space-y-3 text-muted-foreground">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section aria-labelledby="edu-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 id="edu-title" className="text-eyebrow text-muted-foreground lg:col-span-3">
            Education & recognition
          </h2>
          <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:col-span-9">
            <div className="bg-background p-6 sm:p-8">
              <p className="font-mono text-xs text-muted-foreground">{education.period}</p>
              <h3 className="mt-3 text-lg font-semibold">{education.degree}</h3>
              <p className="mt-1 text-muted-foreground">{education.institution}</p>
              <p className="mt-4 font-mono text-sm">{education.score}</p>
            </div>
            {achievements.map((a) => (
              <div key={a.title} className="bg-background p-6 sm:p-8">
                <p className="font-mono text-xs text-accent-text">Hackathon</p>
                <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
                <p className="mt-1 text-muted-foreground">{a.issuer} · {a.project}</p>
                <p className="mt-4 text-sm text-muted-foreground">{a.summary}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="skills-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 id="skills-title" className="text-eyebrow text-muted-foreground lg:col-span-3">
            Skills
          </h2>
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:col-span-9">
            {skillGroups.map((g) => (
              <div key={g.category}>
                <h3 className="font-medium">{g.category}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{g.skills.join(", ")}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
