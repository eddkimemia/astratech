"use client";

import { partners, certifications } from "@/lib/site-data";
import { Reveal } from "./motion";

export function TrustBar() {
  return (
    <section className="relative border-y border-border/60 bg-secondary/40 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Technology partners &amp; certifications
          </p>
        </Reveal>

        {/* Marquee partners */}
        <Reveal delay={0.1}>
          <div className="mask-fade-edges relative mt-7 overflow-hidden">
            <div className="animate-marquee flex w-max items-center gap-12">
              {[...partners, ...partners].map((p, i) => (
                <div
                  key={i}
                  className="flex h-10 items-center justify-center text-lg font-bold tracking-tight text-foreground/40 grayscale transition-all hover:text-foreground/80 hover:grayscale-0"
                >
                  {p.logo}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Certifications */}
        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
            {certifications.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
