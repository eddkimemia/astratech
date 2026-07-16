"use client";

import { features } from "@/lib/site-data";
import { Reveal, StaggerGroup, staggerItem, SectionHeading } from "./motion";
import { motion } from "framer-motion";

export function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-foreground py-20 text-white sm:py-28">
      <div className="bg-grid-dark absolute inset-0 opacity-30" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.55 0.14 162 / 0.18), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: heading + highlight */}
          <div className="flex flex-col gap-6">
            <SectionHeading
              align="left"
              light
              eyebrow="Why Astra Tech"
              title={
                <>
                  Engineered for trust.{" "}
                  <span className="text-gradient">Built for outcomes.</span>
                </>
              }
              description="We combine local market expertise with global standards to deliver technology that genuinely moves your business forward."
            />

            <Reveal delay={0.15}>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-transparent p-6">
                <div className="bg-grid-dark absolute inset-0 opacity-20" />
                <div className="relative">
                  <div className="text-5xl font-bold text-gradient">15+</div>
                  <p className="mt-2 text-sm text-white/70">
                    years protecting Kenyan businesses — from single-site SMEs to
                    multi-county enterprises and public institutions.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Nyeri"].map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/60"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: feature grid */}
          <StaggerGroup className="grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={staggerItem}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-emerald-400/30 hover:bg-white/[0.06]"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-emerald-500/0 blur-2xl transition-all duration-500 group-hover:bg-emerald-500/20" />
                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400 ring-1 ring-emerald-400/20 transition-transform duration-300 group-hover:scale-110">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{f.description}</p>
                </div>
              </motion.div>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
