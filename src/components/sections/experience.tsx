import { Container, Section, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { achievements, education, experiences } from "@/content/experience";
import { cn } from "@/lib/utils";

/** Only numbers that appear on the resume. */
const FACTS = [
  { value: "15+", label: "full-stack modules shipped" },
  { value: "5", label: "portals on one platform" },
  { value: "3", label: "engineers on the team" },
];

export function ExperienceSection() {
  return (
    <Section id="experience" tone="inverted" aria-labelledby="experience-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="experience-title"
            index="02"
            eyebrow="Experience"
            title="Engineering in production."
            description="From intern to SDE 1 at Techechelons, building full-stack modules for a production enterprise SaaS platform in a 3-person development team."
          />

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-border pt-8">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{f.value}</dd>
                <dd className="mt-2 text-sm leading-snug text-muted-foreground">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          <ol className="relative border-l border-border">
            {experiences.map((job, i) => (
              <li key={job.id} className={cn("relative pl-8 sm:pl-10", i > 0 && "mt-14")}>
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1.5 -left-[5px] size-[9px] rounded-full ring-4 ring-background",
                    job.isCurrent ? "bg-accent" : "bg-muted"
                  )}
                />
                <Reveal y={14}>
                  <p className="font-mono text-xs text-muted-foreground">
                    {job.period} · {job.location}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em]">{job.role}</h3>
                  <p className="mt-1 text-muted-foreground">{job.company}</p>
                  <p className="mt-5 text-foreground/90">{job.summary}</p>
                  {job.highlights.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-muted-foreground">
                          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-6 font-mono text-xs leading-relaxed text-muted-foreground">
                    {job.stack.join("  ·  ")}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            <div className="bg-background p-6">
              <p className="text-eyebrow text-muted-foreground">Education</p>
              <p className="mt-3 font-medium">{education.degree}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {education.institution} · {education.period}
              </p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">{education.score}</p>
            </div>
            {achievements.map((a) => (
              <div key={a.title} className="bg-background p-6">
                <p className="text-eyebrow text-accent-text">Hackathon</p>
                <p className="mt-3 font-medium">{a.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{a.issuer}</p>
                <p className="mt-3 text-sm text-muted-foreground">{a.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
