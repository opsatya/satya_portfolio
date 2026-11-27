import { Container, Section, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { skillGroups } from "@/content/skills";

/** Each principle names the tool and where it is actually used (verified in resume/repos). */
const PRINCIPLES = [
  {
    title: "Typed end to end",
    body: "TypeScript from the API to the interface. Zod checks input at the boundary and Prisma keeps queries typed against the schema.",
    usedIn: "Lektus · LocalKart",
  },
  {
    title: "Cache what's read often",
    body: "Redis in front of PostgreSQL for data that is read far more often than it changes, so the database does less repeated work.",
    usedIn: "Lektus",
  },
  {
    title: "Slow work off the request path",
    body: "Expiry, notifications and anything that can wait go to a background job, so the response returns as soon as it can.",
    usedIn: "LocalKart (Agenda)",
  },
  {
    title: "Real-time where it earns its place",
    body: "Socket.IO rooms when several people need to see the same state at once: offers arriving, playback in sync, live chat.",
    usedIn: "LocalKart · CinemaSync · Cancerian Capital",
  },
];

export function HowIBuildSection() {
  return (
    <Section id="how-i-build" aria-labelledby="how-title">
      <Container>
        <SectionHeading
          id="how-title"
          index="03"
          eyebrow="How I build"
          title="A few rules I keep coming back to."
        />

        <ol className="mt-14 border-b border-border sm:mt-16">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} className="border-t border-border">
              <Reveal y={12} className="grid gap-3 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <span className="font-mono text-sm text-accent-text md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-semibold tracking-[-0.025em] md:col-span-4 md:text-2xl">
                  {p.title}
                </h3>
                <p className="text-muted-foreground md:col-span-5">{p.body}</p>
                <p className="font-mono text-xs text-muted-foreground md:col-span-2 md:pt-1.5 md:text-right">
                  {p.usedIn}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {skillGroups.map((g) => (
            <div key={g.category}>
              <h3 className="text-eyebrow text-muted-foreground">{g.category}</h3>
              <ul className="mt-4 space-y-1.5">
                {g.skills.map((s) => (
                  <li key={s} className="text-[0.9375rem]">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
