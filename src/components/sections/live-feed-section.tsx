import { CommitFeed } from "@/components/live/commit-feed";
import { VitalsMonitor } from "@/components/live/vitals-monitor";
import { Container, Section, SectionHeading } from "@/components/site/primitives";
import type { CommitEntry } from "@/content/commit-snapshot";

export function LiveFeedSection({ commits }: { commits: CommitEntry[] }) {
  const projects = new Set(commits.map((c) => c.project)).size;

  return (
    <Section id="live" tone="surface" aria-labelledby="live-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="live-title"
            index="04"
            eyebrow="From the repos"
            title="Work in progress, in public."
            description="Recent commits across my projects: public repositories refresh hourly from GitHub, and LocalKart (private) comes from a saved snapshot. Company code is never shown here."
          />
          <p className="mt-6 font-mono text-xs text-muted-foreground">
            {commits.length} recent commits across {projects} projects
          </p>
          <VitalsMonitor className="mt-10 hidden lg:block" />
        </div>

        <div className="lg:col-span-7">
          <CommitFeed commits={commits} />
          <VitalsMonitor className="mt-12 lg:hidden" />
        </div>
      </Container>
    </Section>
  );
}
