import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { Container, Section, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { ProjectVisual } from "@/components/work/project-visual";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies by Satyajeet Singh: enterprise SaaS, client websites, his own products and side projects.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Section spacing={false} className="pt-10 pb-14 sm:pt-16 md:pb-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Work"
            title="Everything I've built, with what I did on each."
            description="Company work, client sites, my own products and side projects. Each page sticks to what the code and live sites show."
          />
        </Container>
      </Section>

      <Section spacing={false} className="pb-24 md:pb-32">
        <Container className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:gap-y-20">
          {projects.map((p, i) => (
            <Reveal key={p.slug} y={20} delay={(i % 2) * 0.08}>
              <Link href={`/work/${p.slug}`} className="group flex flex-col">
                {p.media.kind === "none" ? (
                  <div className="grid aspect-[4/3] place-items-center rounded-xl border border-border bg-surface-subtle sm:aspect-[16/11]">
                    <p className="font-mono text-sm text-muted-foreground">API · no public screens yet</p>
                  </div>
                ) : (
                  <ProjectVisual project={p} sizes="(min-width: 768px) 50vw, 100vw" />
                )}
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <p className="text-eyebrow text-muted-foreground">
                      {p.index} · {p.type}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-accent-text">
                      {p.title}
                    </h2>
                    <p className="mt-2 max-w-lg text-muted-foreground">{p.summary}</p>
                  </div>
                  <ArrowRight className="mt-8 size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
                </div>
              </Link>
            </Reveal>
          ))}
        </Container>
      </Section>
    </>
  );
}
