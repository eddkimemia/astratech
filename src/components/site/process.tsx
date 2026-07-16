"use client";

import { processSteps } from "@/lib/site-data";
import { Reveal, StaggerGroup, staggerItem, SectionHeading } from "./motion";
import { motion } from "framer-motion";

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-secondary/30 py-20 sm:py-28">
      <div className="bg-dots absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A proven path from{" "}
              <span className="text-gradient">assessment to always-on</span>
            </>
          }
          description="Our four-step engagement model keeps every project transparent, predictable and built to last."
        />

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />

          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <motion.div key={step.step} variants={staggerItem} className="relative">
                {/* Step number node */}
                <div className="relative z-10 mb-6 flex justify-center lg:mb-0">
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-border bg-card shadow-premium">
                    <div className="absolute inset-2 rounded-full bg-gradient-to-br from-primary/10 to-transparent" />
                    <step.icon className="relative h-9 w-9 text-primary" />
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-glow">
                      {step.step}
                    </span>
                    {i < processSteps.length - 1 && (
                      <div className="absolute left-full top-1/2 hidden h-px w-6 -translate-y-1/2 bg-border lg:block" />
                    )}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 text-center shadow-premium transition-all hover:-translate-y-1 hover:shadow-glow lg:text-left">
                  <h3 className="text-base font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex items-center justify-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-5 py-2.5 text-sm shadow-premium">
              <span className="flex h-2 w-2">
                <span className="absolute inline-flex h-2 w-2 animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-muted-foreground">
                Average deployment: <span className="font-semibold text-foreground">2–4 weeks</span> for enterprise rollouts
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
