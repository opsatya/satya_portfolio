import { notFound } from "next/navigation";
import {
  Container,
  Section,
  SectionHeading,
  Eyebrow,
  Tag,
  MetaRow,
  ArrowLink,
} from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { Marquee } from "@/components/site/marquee";
import { ModuleMap } from "@/components/work/module-map";
import { CommitFeed } from "@/components/live/commit-feed";
import { VitalsMonitor } from "@/components/live/vitals-monitor";
import { commitSnapshot } from "@/content/commit-snapshot";

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="space-y-16 py-12">
      <Section spacing={false} className="border-b border-border pb-8">
        <Container className="space-y-4">
          <Eyebrow>00 / DESIGN SYSTEM</Eyebrow>
          <SectionHeading
            title="Design Primitives Styleguide"
            description="Visual test harness for typography, controls, tokens, and components."
          />
          <div className="flex items-center gap-4 pt-4">
            <span className="font-mono text-xs text-muted-foreground">Toggle Theme:</span>
            <ThemeToggle />
          </div>
        </Container>
      </Section>

      {/* Buttons */}
      <Section spacing={false}>
        <Container className="space-y-6">
          <h2 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
            Buttons & Variants
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="default">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="link">Link Button</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </Container>
      </Section>

      {/* Tags and Links */}
      <Section spacing={false}>
        <Container className="space-y-6">
          <h2 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
            Tags & MetaRows
          </h2>
          <div className="flex flex-wrap gap-2">
            <Tag>TypeScript</Tag>
            <Tag>Fastify</Tag>
            <Tag>PostgreSQL</Tag>
            <Tag>Prisma ORM</Tag>
            <Tag>Redis</Tag>
          </div>
          <div className="max-w-md space-y-2">
            <MetaRow label="Role">Software Development Engineer 1</MetaRow>
            <MetaRow label="Location">Pune, India</MetaRow>
            <MetaRow label="Links">
              <ArrowLink href="https://github.com/opsatya">GitHub Profile</ArrowLink>
            </MetaRow>
          </div>
        </Container>
      </Section>

      {/* Module Map */}
      <Section spacing={false}>
        <Container className="space-y-6">
          <h2 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
            Module Map Primitive
          </h2>
          <ModuleMap />
        </Container>
      </Section>

      {/* Commit Feed */}
      <Section spacing={false}>
        <Container className="space-y-6">
          <h2 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
            Commit Feed
          </h2>
          <CommitFeed commits={commitSnapshot.slice(0, 4)} />
        </Container>
      </Section>

      {/* Vitals Monitor */}
      <Section spacing={false}>
        <Container className="space-y-6">
          <h2 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
            Live Vitals Monitor
          </h2>
          <VitalsMonitor />
        </Container>
      </Section>

      {/* Marquee */}
      <Section spacing={false}>
        <Container className="space-y-6">
          <h2 className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
            Marquee Component
          </h2>
          <div className="border-y border-border py-4">
            <Marquee repeat={3}>
              <span className="font-mono text-sm uppercase tracking-widest text-muted-foreground mx-4">
                FASTIFY · PRISMA · POSTGRESQL · REDIS · TYPESCRIPT · DOCKER · AWS
              </span>
            </Marquee>
          </div>
        </Container>
      </Section>
    </div>
  );
}
