import Image from "next/image";

import type { Project } from "@/content/projects";
import { ModuleMap } from "@/components/work/module-map";
import { cn } from "@/lib/utils";

/**
 * The image for a project, chosen by its media kind:
 *  - browser: screenshot in a window frame on a tinted backdrop (+ optional phone)
 *  - fill:    artwork that fills the frame
 *  - diagram: Lektus module map (no public screens for company work)
 * Hover motion is driven by a `group` on the parent link.
 */
export function ProjectVisual({
  project,
  sizes = "(min-width: 1024px) 58vw, 100vw",
  priority = false,
  className,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const { media } = project;

  if (media.kind === "diagram") {
    return <ModuleMap compact className={cn("py-10 sm:aspect-[16/11] sm:py-8", className)} />;
  }

  if (media.kind === "coming-soon") {
    return (
      <div className={cn("relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-[#EEEAF4] px-8 text-center sm:aspect-[16/11]", className)}>
        <div aria-hidden className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,#8B7DA4_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="relative max-w-md">
          <p className="text-eyebrow text-[#625775]">{media.label}</p>
          <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[#17131D] sm:text-5xl">
            {media.title}
          </h3>
          <p className="mt-4 text-sm leading-6 text-[#625775] sm:text-base">
            AI-assisted legal transparency for clients and lawyers.
          </p>
        </div>
      </div>
    );
  }

  if (media.kind === "fill") {
    return (
      <div className={cn("relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-subtle sm:aspect-[16/11]", className)}>
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          style={{ objectPosition: media.position }}
        />
      </div>
    );
  }

  if (media.kind === "browser") {
    return (
      <div
        className={cn("relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[16/11]", className)}
        style={{ backgroundColor: media.backdrop }}
      >
        <div className="absolute inset-x-[7%] top-[9%] bottom-0 overflow-hidden rounded-t-lg bg-white shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)] ring-1 ring-black/10 transition-transform duration-700 ease-out group-hover:-translate-y-[2%]">
          <div aria-hidden className="flex h-6 items-center gap-1.5 border-b border-black/10 bg-[#f4f3f1] px-3 sm:h-7">
            <span className="size-2 rounded-full bg-black/15" />
            <span className="size-2 rounded-full bg-black/15" />
            <span className="size-2 rounded-full bg-black/15" />
          </div>
          <div className="relative h-[calc(100%-1.5rem)] sm:h-[calc(100%-1.75rem)]">
            <Image
              src={media.src}
              alt={media.alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-contain object-top bg-[#101827]"
            />
          </div>
        </div>

        {media.mobileSrc && (
          <div className="absolute right-[4%] bottom-[-6%] w-[22%] overflow-hidden rounded-[1.1rem] border-[5px] border-[#111] bg-[#111] shadow-[0_24px_50px_-16px_rgb(0_0_0/0.5)] transition-transform duration-700 ease-out group-hover:-translate-y-[4%]">
            <div className="relative aspect-[390/760]">
              <Image
                src={media.mobileSrc}
                alt={media.mobileAlt ?? ""}
                fill
                sizes="(min-width: 1024px) 14vw, 25vw"
                className="rounded-[0.75rem] object-cover object-top"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}
