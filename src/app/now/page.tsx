import { Metadata } from "next";
import { Container, Section, SectionHeading } from "@/components/site/primitives";
import { CommitFeed } from "@/components/live/commit-feed";
import { VitalsMonitor } from "@/components/live/vitals-monitor";
import { nowData } from "@/content/now";
import { getRecentCommits } from "@/lib/github";

export const metadata: Metadata = {
  title: "Now",
  description:
    "Current engineering focus, active production responsibilities, and recent git activity of Satyajeet Singh.",
};

export const revalidate = 3600; // Hourly ISR

export default async function NowPage() {
  const commits = await getRecentCommits(15);

  return (
    <Section spacing={true}>
      <Container className="space-y-16 max-w-4xl">
        <SectionHeading
          eyebrow="NOW / 03"
          title="What I'm building now."
          description={`Live overview as of ${nowData.lastUpdated}. Based in ${nowData.location}.`}
        />

        {/* Current focus items */}
        <div className="grid grid-cols-1 gap-6 border-t border-border pt-10 sm:grid-cols-2">
          {nowData.items.map((item, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-lg border border-border bg-surface p-6 space-y-4"
            >
              <div className="space-y-2">
                <span className="rounded bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-semibold text-accent border border-border">
                  {item.tag}
                </span>
                <h2 className="font-sans text-lg font-semibold text-foreground pt-1">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Live Activity & Telemetry */}
        <div className="space-y-8 border-t border-border pt-12">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-sans text-2xl font-semibold text-foreground">
                Live Repository Commits
              </h2>
              <p className="text-sm text-muted-foreground">
                Fetched directly from public GitHub repos with hourly revalidation.
              </p>
            </div>
          </div>

          <CommitFeed commits={commits} />
        </div>

        {/* In-Browser Vitals Telemetry */}
        <div className="space-y-6 border-t border-border pt-12">
          <h2 className="font-sans text-2xl font-semibold text-foreground">
            Browser Performance Telemetry
          </h2>
          <VitalsMonitor />
        </div>
      </Container>
    </Section>
  );
}
