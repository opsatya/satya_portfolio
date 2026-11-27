import { HeroSection } from "@/components/sections/hero";
import { SelectedWorkSection } from "@/components/sections/selected-work";
import { ExperienceSection } from "@/components/sections/experience";
import { HowIBuildSection } from "@/components/sections/how-i-build";
import { LiveFeedSection } from "@/components/sections/live-feed-section";
import { AlsoBuiltSection } from "@/components/sections/also-built";
import { getRecentCommits } from "@/lib/github";

export const revalidate = 3600; // ISR hourly

export default async function HomePage() {
  const commits = await getRecentCommits(10);
  const latestCommit = commits[0];

  return (
    <div className="flex flex-col">
      <HeroSection latestCommit={latestCommit} />
      <SelectedWorkSection />
      <ExperienceSection />
      <HowIBuildSection />
      <LiveFeedSection commits={commits} />
      <AlsoBuiltSection />
    </div>
  );
}
