import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container, Section } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { ModuleMap } from "@/components/work/module-map";
import { ProjectVisual } from "@/components/work/project-visual";
import { getProjectBySlug, projects } from "@/content/projects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const next = projects[(currentIndex + 1) % projects.length];

  const meta = [
    { label: "Role", value: project.role },
    { label: "Team", value: project.team },
    { label: "Timeline", value: project.year },
    { label: "Status", value: project.status },
  ];

  return (
    <>
      <Section spacing={false} className="pt-10 pb-12 sm:pt-16 md:pb-16">
        <Container>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            All work
          </Link>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <p className="text-eyebrow flex items-center gap-3 text-muted-foreground">
                <span className="text-accent-text">{project.index}</span>
                <span aria-hidden className="h-px w-6 bg-current opacity-40" />
                {project.type}
              </p>
              <h1 className="text-display mt-6">{project.title}</h1>
            </div>
            <p className="text-lead text-muted-foreground lg:col-span-4 lg:pb-3">{project.summary}</p>
          </div>
        </Container>
      </Section>

      {project.media.kind !== "none" && (
        <Container>
          <Reveal y={20}>
            {project.media.kind === "diagram" ? (
              <ModuleMap className="min-h-[28rem] py-12 sm:py-16" />
            ) : (
              <ProjectVisual
                project={project}
                priority
                sizes="(min-width: 1344px) 1264px, 100vw"
                className="sm:aspect-[16/9]"
              />
            )}
          </Reveal>
        </Container>
      )}

      <Section>
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6 lg:grid-cols-1">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-eyebrow text-muted-foreground">{m.label}</dt>
                  <dd className="mt-2">{m.value}</dd>
                </div>
              ))}
              <div className="col-span-2 lg:col-span-1">
                <dt className="text-eyebrow text-muted-foreground">Stack</dt>
                <dd className="mt-2 text-foreground/85">{project.stack.join(" · ")}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-6">
              {project.links.live && <OutLink href={project.links.live}>Visit live site</OutLink>}
              {project.links.github && <OutLink href={project.links.github}>View on GitHub</OutLink>}
              {project.links.research && (
                <span className="rounded-full border border-border bg-surface-subtle px-3 py-1.5 text-sm text-muted-foreground">
                  Research paper - coming soon
                </span>
              )}
              {project.links.isPrivate && (
                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Lock className="mt-0.5 size-4 shrink-0" />
                  Company work. Code and screens are private, so this page sticks to what I can share.
                </p>
              )}
            </div>
          </aside>

          <div className="space-y-16 lg:col-span-7 lg:col-start-6">
            <Block title="Context">
              <p className="text-lead">{project.problem}</p>
            </Block>

            <Block title="What I built">
              <ul className="space-y-4">
                {project.whatIBuilt.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span aria-hidden className="mt-[0.75em] h-px w-4 shrink-0 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Engineering notes">
              <ol className="border-b border-border">
                {project.engineeringNotes.map((note, i) => (
                  <li key={note} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-border py-4">
                    <span className="font-mono text-sm text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-muted-foreground">{note}</span>
                  </li>
                ))}
              </ol>
            </Block>

            <Block title="Outcome">
              <p className="text-xl font-medium tracking-[-0.02em]">{project.outcome}</p>
            </Block>
          </div>
        </Container>
      </Section>

      <Section tone="surface" spacing={false} className="border-t border-border">
        <Container>
          <Link href={`/work/${next.slug}`} className="group flex flex-col gap-3 py-14 sm:py-20">
            <span className="text-eyebrow text-muted-foreground">Next project</span>
            <span className="flex items-center justify-between gap-6">
              <span className="text-section transition-colors group-hover:text-accent-text">{next.title}</span>
              <ArrowRight className="size-8 shrink-0 transition-transform group-hover:translate-x-2 sm:size-12" />
            </span>
            <span className="max-w-xl text-muted-foreground">{next.summary}</span>
          </Link>
        </Container>
      </Section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-eyebrow mb-6 text-muted-foreground">{title}</h2>
      {children}
    </section>
  );
}

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1.5 font-medium transition-colors hover:text-accent-text"
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
