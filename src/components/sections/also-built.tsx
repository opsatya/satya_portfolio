import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container, Section, SectionHeading } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { alsoBuiltProjects } from "@/content/projects";

export function AlsoBuiltSection() {
  return (
    <Section id="also-built" aria-labelledby="also-title">
      <Container>
        <SectionHeading id="also-title" index="05" eyebrow="Also built" title="Side projects and a hackathon." />

        <ul className="mt-14 border-b border-border sm:mt-16">
          {alsoBuiltProjects.map((p) => {
            const thumb = p.media.kind === "browser" || p.media.kind === "fill" ? p.media : null;
            return (
              <li key={p.slug} className="border-t border-border">
                <Reveal y={10}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group grid gap-5 py-7 sm:grid-cols-[9rem_1fr_auto] sm:items-center sm:gap-8"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-surface-subtle max-sm:max-w-56">
                      {thumb ? (
                        <Image
                          src={thumb.src}
                          alt=""
                          fill
                          sizes="(min-width: 640px) 9rem, 14rem"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : p.media.kind === "coming-soon" ? (
                        <div className="absolute inset-0 grid place-items-center bg-[#EEEAF4] px-3 text-center">
                          <div>
                            <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[#625775]">
                              {p.media.label}
                            </p>
                            <p className="mt-1.5 text-sm font-semibold tracking-tight text-[#17131D]">
                              {p.media.title}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <span className="absolute inset-0 grid place-items-center font-mono text-xs text-muted-foreground">
                          API only
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="text-xl font-semibold tracking-[-0.025em] transition-colors group-hover:text-accent-text">
                          {p.title}
                        </h3>
                        {p.slug === "cancerian-capital" && (
                          <span className="rounded-md bg-accent-subtle px-2 py-0.5 font-mono text-[0.6875rem] font-medium text-accent-text">
                            2nd runner-up
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 max-w-2xl text-muted-foreground">{p.summary}</p>
                      <p className="mt-3 font-mono text-xs text-muted-foreground">
                        {p.type} · {p.stack.slice(0, 4).join(" · ")}
                      </p>
                    </div>

                    <ArrowRight
                      aria-hidden
                      className="hidden size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground sm:block"
                    />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
