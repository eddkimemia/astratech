"use client";

import { useState } from "react";
import { testimonials } from "@/lib/site-data";
import { Reveal, SectionHeading } from "./motion";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const count = testimonials.length;

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + count) % count);
  };

  const active = testimonials[index];

  return (
    <section className="relative overflow-hidden bg-foreground py-20 text-white sm:py-28">
      <div className="bg-grid-dark absolute inset-0 opacity-25" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 80% 20%, oklch(0.78 0.13 75 / 0.12), transparent 70%), radial-gradient(ellipse 50% 50% at 20% 80%, oklch(0.55 0.14 162 / 0.15), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          eyebrow="Client stories"
          title={
            <>
              Trusted by leaders,{" "}
              <span className="text-gradient">valued by teams</span>
            </>
          }
          description="Real outcomes from real organisations across Kenya and East Africa."
        />

        <Reveal delay={0.15}>
          <div className="relative mt-14">
            <Quote className="mx-auto mb-6 h-12 w-12 text-emerald-400/40" />

            <div className="relative min-h-[260px] sm:min-h-[220px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <div className="mb-5 flex justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mx-auto max-w-3xl text-balance text-xl font-medium leading-relaxed text-white/90 sm:text-2xl">
                    “{active.quote}”
                  </blockquote>
                  <div className="mt-7 flex items-center justify-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-sm font-bold text-white">
                      {active.initials}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-white">{active.name}</div>
                      <div className="text-sm text-white/60">
                        {active.role}, {active.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => go(-1)}
                className="h-10 w-10 rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDirection(i > index ? 1 : -1);
                      setIndex(i);
                    }}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === index ? "w-8 bg-emerald-400" : "w-2 bg-white/20 hover:bg-white/40",
                    )}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={() => go(1)}
                className="h-10 w-10 rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
