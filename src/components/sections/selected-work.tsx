import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";

import { ArrowLink, Container, Section, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { ProjectVisual } from "@/components/work/project-visual";
import { featuredProjects, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

export function SelectedWorkSection() {
  return (
    <Section id="work" tone="surface" aria-labelledby="work-title">
      <Container>
        <SectionHeading
          id="work-title"
          index="01"
          eyebrow="Selected work"
          title="Production systems, client sites and my own products."
          aside={<ArrowLink href="/work">All projects</ArrowLink>}
        />

        <div className="mt-16 flex flex-col gap-20 sm:mt-20 lg:gap-28">
          {featuredProjects.map((project, i) => (
            <FeaturedProject key={project.slug} project={project} flip={i % 2 === 1} priority={i === 0} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

function FeaturedProject({
  project,
  flip,
  priority,
}: {
  project: Project;
  flip: boolean;
  priority: boolean;
}) {
  const href = `/work/${project.slug}`;

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14"
    >
      <Reveal y={24} className={cn("lg:col-span-7", flip && "lg:order-2")}>
        <Link href={href} className="group block rounded-xl" aria-label={`${project.title} case study`} tabIndex={-1}>
          <ProjectVisual project={project} priority={priority} />
        </Link>
      </Reveal>

      <Reveal y={16} delay={0.08} className={cn("flex flex-col lg:col-span-5", flip && "lg:order-1")}>
        <p className="text-eyebrow flex items-center gap-3 text-muted-foreground">
          <span className="text-accent-text">{project.index}</span>
          <span aria-hidden className="h-px w-6 bg-current opacity-40" />
          {project.type}
        </p>

        <h3 id={`${project.slug}-title`} className="text-title mt-5">
          <Link href={href} className="transition-colors hover:text-accent-text">
            {project.title}
          </Link>
        </h3>

        <p className="text-lead mt-4 text-muted-foreground">{project.summary}</p>

        <dl className="mt-8 grid grid-cols-[5.5rem_1fr] gap-y-3 border-t border-border pt-6 text-sm">
          <dt className="text-muted-foreground">Role</dt>
          <dd>{project.role}</dd>
          <dt className="text-muted-foreground">Stack</dt>
          <dd className="text-foreground/85">{project.stack.slice(0, 5).join(" · ")}</dd>
          <dt className="text-muted-foreground">Status</dt>
          <dd className="flex items-center gap-2">
            <span
              aria-hidden
              className={cn(
                "size-1.5 rounded-full",
                project.status === "In build" ? "bg-warn" : project.status === "Prototype" ? "bg-muted" : "bg-accent"
              )}
            />
            {project.status}
          </dd>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href={href}
            className="group inline-flex items-center gap-2 font-medium transition-colors hover:text-accent-text"
          >
            Read case study
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
          {project.links.live && (
            <ExternalLink href={project.links.live}>Live site</ExternalLink>
          )}
          {project.links.github && <ExternalLink href={project.links.github}>GitHub</ExternalLink>}
          {project.links.isPrivate && (
            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <Lock className="size-3.5" /> Private company work
            </span>
          )}
        </div>
      </Reveal>
    </article>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      {children}
      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
