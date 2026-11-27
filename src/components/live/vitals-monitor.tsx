"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Metric } from "web-vitals";

type Key = "LCP" | "INP" | "CLS" | "FCP" | "TTFB";
type Rating = Metric["rating"];
type Reading = { value: number; rating: Rating };

const METRICS: {
  key: Key;
  name: string;
  what: string;
  good: number;
  poor: number;
  unit: "ms" | "";
}[] = [
  { key: "LCP", name: "Largest Contentful Paint", what: "Main content render speed", good: 2500, poor: 4000, unit: "ms" },
  { key: "INP", name: "Interaction to Next Paint", what: "User interaction responsiveness", good: 200, poor: 500, unit: "ms" },
  { key: "CLS", name: "Cumulative Layout Shift", what: "Visual stability score", good: 0.1, poor: 0.25, unit: "" },
  { key: "FCP", name: "First Contentful Paint", what: "Initial DOM render speed", good: 1800, poor: 3000, unit: "ms" },
  { key: "TTFB", name: "Time to First Byte", what: "Server response time", good: 800, poor: 1800, unit: "ms" },
];

const ratingColor: Record<Rating, string> = {
  good: "bg-pass",
  "needs-improvement": "bg-warn",
  poor: "bg-fail",
};

export function VitalsMonitor({ className }: { className?: string }) {
  const [readings, setReadings] = useState<Partial<Record<Key, Reading>>>({});

  useEffect(() => {
    let cancelled = false;
    const report = (m: Metric) => {
      if (cancelled) return;
      setReadings((r) => ({ ...r, [m.name]: { value: m.value, rating: m.rating } }));
    };

    import("web-vitals").then(({ onLCP, onINP, onCLS, onFCP, onTTFB }) => {
      const opts = { reportAllChanges: true };
      onLCP(report, opts);
      onINP(report, opts);
      onCLS(report, opts);
      onFCP(report, opts);
      onTTFB(report, opts);
    }).catch(() => {
      // Graceful fallback if web-vitals fails to load
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const measured = METRICS.filter((m) => readings[m.key]).length;

  return (
    <figure className={cn("rounded-xl border border-border bg-surface p-5 sm:p-6", className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-eyebrow flex items-center gap-2 text-muted-foreground">
            <span aria-hidden className="size-1.5 rounded-full bg-accent animate-pulse-subtle" />
            Core Web Vitals
          </p>
          <p className="mt-2 font-semibold tracking-[-0.02em]">This page, measured in your browser</p>
        </div>
        <p className="shrink-0 font-mono text-xs text-muted-foreground" aria-live="polite">
          {measured === 0 ? "Measuring…" : `${measured}/5`}
        </p>
      </div>

      <ul className="mt-5 divide-y divide-border border-y border-border">
        {METRICS.map((m) => {
          const r = readings[m.key];
          return (
            <li key={m.key} className="flex items-center gap-3 py-2.5 text-sm">
              <span
                aria-hidden
                className={cn("size-2 shrink-0 rounded-full", r ? ratingColor[r.rating] : "bg-border")}
              />
              <abbr title={m.what} className="w-12 font-mono text-xs font-medium no-underline">
                {m.key}
              </abbr>
              <span className="min-w-0 flex-1 truncate text-muted-foreground max-sm:hidden">{m.what}</span>
              <span className="ml-auto font-mono text-[0.8125rem] tabular-nums">
                {r ? (m.unit === "" ? r.value.toFixed(2) : `${Math.round(r.value)} ms`) : "—"}
              </span>
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Measured with Google&apos;s web-vitals library. Nothing is sent anywhere. INP appears after
        you interact.
      </figcaption>
    </figure>
  );
}
