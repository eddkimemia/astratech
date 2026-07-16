"use client";

import { stats } from "@/lib/site-data";
import { Reveal, AnimatedCounter, StaggerGroup, staggerItem } from "./motion";
import { motion } from "framer-motion";

export function Stats() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-secondary/40 p-8 shadow-premium sm:p-12">
            <div className="bg-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />
            <div
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
              style={{ background: "oklch(0.55 0.14 162 / 0.3)" }}
            />
            <div className="relative">
              <div className="mb-10 text-center">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Numbers that speak to <span className="text-gradient">reliability</span>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                  A track record built one secure deployment at a time.
                </p>
              </div>
              <StaggerGroup className="grid grid-cols-2 gap-8 lg:grid-cols-4">
                {stats.map((s) => (
                  <motion.div
                    key={s.label}
                    variants={staggerItem}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <div className="text-4xl font-bold tracking-tight sm:text-5xl">
                      <AnimatedCounter value={s.value} suffix={s.suffix} />
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-muted-foreground">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
