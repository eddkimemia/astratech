"use client";

import { services } from "@/lib/site-data";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal, StaggerGroup, staggerItem, SectionHeading, TiltCard } from "./motion";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const accentMap: Record<string, { ring: string; bg: string; text: string; glow: string; border: string }> = {
  emerald: {
    ring: "group-hover:ring-emerald-500/30",
    bg: "bg-emerald-500/10",
    text: "text-emerald-600",
    glow: "group-hover:shadow-[0_20px_60px_-15px_oklch(0.55_0.14_162/0.35)]",
    border: "group-hover:border-emerald-500/40",
  },
  amber: {
    ring: "group-hover:ring-amber-500/30",
    bg: "bg-amber-500/10",
    text: "text-amber-600",
    glow: "group-hover:shadow-[0_20px_60px_-15px_oklch(0.78_0.13_75/0.35)]",
    border: "group-hover:border-amber-500/40",
  },
  teal: {
    ring: "group-hover:ring-teal-500/30",
    bg: "bg-teal-500/10",
    text: "text-teal-600",
    glow: "group-hover:shadow-[0_20px_60px_-15px_oklch(0.6_0.13_200/0.35)]",
    border: "group-hover:border-teal-500/40",
  },
};

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="bg-dots absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Full-spectrum security &amp;{" "}
              <span className="text-gradient">IT capabilities</span>
            </>
          }
          description="Six integrated practice areas that cover every layer of your technology stack — from physical security to the cloud, and everything between."
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const accent = accentMap[service.accent];
            return (
              <motion.div key={service.id} variants={staggerItem}>
                <TiltCard className="h-full">
                  <a
                    href="#contact"
                    className={cn(
                      "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-premium transition-all duration-300 hover:-translate-y-1",
                      accent.glow,
                      accent.border,
                    )}
                  >
                    {/* hover sheen */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
                    </div>

                    <div className="relative flex items-start justify-between">
                      <div
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-xl ring-1 ring-border transition-all duration-300 group-hover:scale-110",
                          accent.bg,
                          accent.ring,
                        )}
                      >
                        <service.icon className={cn("h-6 w-6", accent.text)} />
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-muted-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                    </div>

                    <div className="relative mt-5">
                      <h3 className="text-lg font-bold tracking-tight">{service.title}</h3>
                      <p className={cn("mt-0.5 text-sm font-medium", accent.text)}>
                        {service.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                    </div>

                    <ul className="relative mt-5 space-y-2 border-t border-border/60 pt-5">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                          <Check className={cn("mt-0.5 h-4 w-4 shrink-0", accent.text)} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </a>
                </TiltCard>
              </motion.div>
            );
          })}
        </StaggerGroup>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-gradient-to-r from-primary/5 to-amber-500/5 p-6 sm:flex-row sm:p-8">
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-bold sm:text-xl">
                Not sure which solution fits your business?
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Book a free 30-minute consultation with our solutions architects.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:bg-primary/90 hover:shadow-glow-lg"
            >
              Talk to an expert
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
