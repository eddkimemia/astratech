"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Play, Star, Phone, Lock, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, AnimatedCounter } from "./motion";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-foreground text-background">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#070b09]" />
      <div className="bg-grid-dark absolute inset-0 opacity-40" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.55 0.14 162 / 0.35), transparent 60%), radial-gradient(ellipse 50% 50% at 90% 30%, oklch(0.78 0.13 75 / 0.12), transparent 60%)",
        }}
      />
      {/* Floating blobs */}
      <div className="animate-blob absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="animate-blob absolute right-0 top-1/3 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl [animation-delay:6s]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left content */}
          <div className="flex flex-col items-start gap-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                Trusted by 500+ organisations across East Africa
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
                Security &amp; IT solutions that{" "}
                <span className="text-gradient">protect, connect</span> and{" "}
                <span className="text-gradient-gold">power</span> your business
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                From enterprise-grade surveillance and resilient networks to proactive
                cybersecurity and smart automation — Astra Tech engineers the technology
                backbone trusted across Kenya and East Africa.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" className="h-12 gap-2 bg-primary px-6 text-base shadow-glow-lg hover:bg-primary/90">
                  <a href="#contact" className="flex items-center gap-2">
                    Get a Free Consultation
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 gap-2 border-white/20 bg-white/5 px-6 text-base text-white hover:bg-white/10 hover:text-white"
                >
                  <a href="#services" className="flex items-center gap-2">
                    <Play className="h-4 w-4" />
                    Explore Services
                  </a>
                </Button>
              </div>
            </Reveal>

            {/* Trust row */}
            <Reveal delay={0.24}>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                <div className="flex items-center gap-1.5">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-sm text-white/70">
                    <span className="font-semibold text-white">4.9/5</span> client rating
                  </span>
                </div>
                <div className="h-4 w-px bg-white/15" />
                <div className="flex items-center gap-1.5 text-sm text-white/70">
                  <Lock className="h-4 w-4 text-emerald-400" />
                  ISO 27001 aligned
                </div>
                <div className="h-4 w-px bg-white/15" />
                <div className="flex items-center gap-1.5 text-sm text-white/70">
                  <Cpu className="h-4 w-4 text-amber-400" />
                  Certified engineers
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right visual */}
          <Reveal delay={0.2} y={32}>
            <HeroVisual />
          </Reveal>
        </div>

        {/* Hero stats bar */}
        <Reveal delay={0.3}>
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 lg:mt-20 lg:grid-cols-4">
            {[
              { value: 500, suffix: "+", label: "Clients protected" },
              { value: 12, suffix: "", label: "Counties served" },
              { value: 24, suffix: "/7", label: "SOC monitoring" },
              { value: 99.9, suffix: "%", label: "Uptime SLA" },
            ].map((s) => (
              <div key={s.label} className="bg-white/[0.02] px-5 py-6 text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-white/50 sm:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Bottom fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Main dashboard card */}
      <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-5 shadow-2xl backdrop-blur-xl">
        {/* Window controls */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="flex items-center gap-1.5 text-[0.65rem] text-white/40">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            astra-soc.live
          </div>
        </div>

        {/* Status header */}
        <div className="mb-4 flex items-center justify-between rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/15">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span className="absolute inset-0 rounded-lg border border-emerald-400/40 animate-pulse-ring" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">All systems secured</div>
              <div className="text-[0.7rem] text-white/50">Last scan: 2 min ago</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-emerald-400">99.9%</div>
            <div className="text-[0.65rem] text-white/40">uptime</div>
          </div>
        </div>

        {/* Threat grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { label: "Threats blocked", value: "1,284", icon: Lock, color: "text-emerald-400" },
            { label: "Active endpoints", value: "342", icon: Cpu, color: "text-amber-400" },
            { label: "Cameras online", value: "96/96", icon: ShieldCheck, color: "text-emerald-400" },
            { label: "Avg response", value: "1.2s", icon: Phone, color: "text-amber-400" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <m.icon className={`mb-2 h-4 w-4 ${m.color}`} />
              <div className="text-lg font-bold text-white">{m.value}</div>
              <div className="text-[0.65rem] text-white/50">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Live activity */}
        <div className="mt-3 space-y-2">
          <div className="text-[0.7rem] font-medium uppercase tracking-wider text-white/40">
            Live activity
          </div>
          {[
            { t: "Endpoint scan completed", c: "text-emerald-400", time: "now" },
            { t: "Firewall rule updated", c: "text-amber-400", time: "3m" },
            { t: "Anomaly detected & blocked", c: "text-emerald-400", time: "8m" },
          ].map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
              className="flex items-center justify-between rounded-lg bg-white/[0.02] px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${a.c.replace("text", "bg")}`} />
                <span className="text-xs text-white/70">{a.t}</span>
              </div>
              <span className="text-[0.65rem] text-white/40">{a.time}</span>
            </motion.div>
          ))}
        </div>

        {/* Scan line */}
        <div className="pointer-events-none absolute inset-x-4 top-20 h-px overflow-hidden">
          <div className="animate-scan h-full w-full bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />
        </div>
      </div>

      {/* Floating badge - certified */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-4 top-1/3 hidden rounded-2xl border border-white/10 bg-foreground/90 p-3 shadow-xl backdrop-blur sm:block"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15">
            <ShieldCheck className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <div className="text-xs font-semibold text-white">ISO 27001</div>
            <div className="text-[0.65rem] text-white/50">Certified processes</div>
          </div>
        </div>
      </motion.div>

      {/* Floating badge - response */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -right-3 bottom-8 hidden rounded-2xl border border-white/10 bg-foreground/90 p-3 shadow-xl backdrop-blur sm:block"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15">
            <Phone className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <div className="text-xs font-semibold text-white">&lt; 1 hr response</div>
            <div className="text-[0.65rem] text-white/50">Critical incidents</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
