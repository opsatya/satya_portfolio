import type { Metadata } from "next";

import { CommitFeed } from "@/components/live/commit-feed";
import { VitalsMonitor } from "@/components/live/vitals-monitor";
import { Container, Section, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { nowData } from "@/content/now";
import { getRecentCommits } from "@/lib/github";

export const metadata: Metadata = {
  title: "Now",
  description: "What Satyajeet Singh is working on right now, with recent commits from his public repositories.",
  alternates: { canonical: "/now" },
};

export const revalidate = 3600; // hourly ISR

export default async function NowPage() {
  const commits = await getRecentCommits(15);

  return (
    <>
      <Section spacing={false} className="pt-10 pb-16 sm:pt-16 md:pb-24">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow={`Now · updated ${nowData.lastUpdated}`}
            title="What I'm working on right now."
          />

          <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {nowData.items.map((item, i) => (
              <li key={item.title} className="bg-background">
                <Reveal y={12} delay={i * 0.06} className="flex h-full flex-col p-6 sm:p-8">
                  <p className="text-eyebrow text-accent-text">{item.tag}</p>
                  <h2 className="mt-4 text-xl font-semibold tracking-[-0.025em]">{item.title}</h2>
                  <p className="mt-3 text-muted-foreground">{item.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="commits-title">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <h2 id="commits-title" className="text-title">
              Recent commits
            </h2>
            <p className="mt-4 text-muted-foreground">
              From my public GitHub repositories, refreshed hourly. LocalKart is private, so its
              commits come from a saved snapshot and aren&apos;t linked.
            </p>
            <VitalsMonitor className="mt-10 hidden lg:block" />
          </div>
          <div className="lg:col-span-8">
            <CommitFeed commits={commits} />
            <VitalsMonitor className="mt-12 lg:hidden" />
          </div>
        </Container>
      </Section>
    </>
  );
}
