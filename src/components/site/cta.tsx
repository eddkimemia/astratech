"use client";

import { Reveal } from "./motion";
import { ArrowRight, PhoneCall, ShieldCheck } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-12 text-white shadow-2xl sm:px-12 sm:py-16">
            <div className="bg-grid-dark absolute inset-0 opacity-30" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 80% 50%, oklch(0.55 0.14 162 / 0.3), transparent 60%), radial-gradient(ellipse 40% 60% at 10% 30%, oklch(0.78 0.13 75 / 0.15), transparent 60%)",
              }}
            />
            <div className="animate-blob absolute -left-10 top-0 h-60 w-60 rounded-full bg-emerald-500/20 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Free, no-obligation security assessment
                </div>
                <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
                  Ready to secure and{" "}
                  <span className="text-gradient">scale your business?</span>
                </h2>
                <p className="mt-4 text-base text-white/70 sm:text-lg">
                  Book a 30-minute consultation with our solutions architects. We'll review
                  your current setup and outline exactly where you can improve — at no cost.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:shrink-0">
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground shadow-glow-lg transition-all hover:bg-primary/90 hover:shadow-glow-lg"
                >
                  Book my assessment
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="tel:+254700000000"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 text-base font-semibold text-white transition-all hover:bg-white/10"
                >
                  <PhoneCall className="h-4 w-4" />
                  +254 700 000 000
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
