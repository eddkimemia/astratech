"use client";

import { Logo } from "./logo";
import { services } from "@/lib/site-data";
import { Phone, Mail, MapPin, ArrowRight, Linkedin, Twitter, Facebook, Youtube } from "lucide-react";

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Our Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Leadership", href: "#team" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const resourceLinks = [
  { label: "Security Assessment", href: "#contact" },
  { label: "Case Studies", href: "#industries" },
  { label: "Client Stories", href: "#" },
  { label: "Knowledge Base", href: "#faq" },
  { label: "Support Center", href: "#contact" },
  { label: "Careers", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/10 bg-[#070b09] text-white">
      <div className="bg-grid-dark absolute inset-0 opacity-20" />
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.55 0.14 162 / 0.6), transparent)" }}
      />

      {/* Newsletter strip */}
      <div className="relative border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:px-8">
          <div className="text-center lg:text-left">
            <h3 className="text-xl font-bold sm:text-2xl">
              Stay ahead of threats &amp; tech trends
            </h3>
            <p className="mt-1.5 text-sm text-white/60">
              Monthly insights on security, infrastructure and digital transformation in East Africa.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md items-center gap-2"
          >
            <input
              type="email"
              required
              placeholder="you@company.co.ke"
              className="h-11 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 focus:border-emerald-400/50 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
            />
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:bg-primary/90"
            >
              Subscribe
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Logo variant="light" />
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              World-class security systems, networking, IT infrastructure, cybersecurity
              and smart business solutions — trusted across Kenya &amp; East Africa.
            </p>
            <div className="flex gap-2">
              {[Linkedin, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-all hover:border-emerald-400/30 hover:bg-emerald-400/10 hover:text-emerald-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-sm text-white/60 transition-colors hover:text-emerald-400"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/60 transition-colors hover:text-emerald-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {resourceLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-white/60 transition-colors hover:text-emerald-400"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Get in touch
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  4th Floor, Westlands Office Park,
                  <br />
                  Ring Road Westlands, Nairobi, Kenya
                </span>
              </li>
              <li>
                <a href="tel:+254700000000" className="flex items-center gap-2.5 text-sm text-white/60 transition-colors hover:text-emerald-400">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                  +254 700 000 000
                </a>
              </li>
              <li>
                <a href="mailto:hello@astratech.co.ke" className="flex items-center gap-2.5 text-sm text-white/60 transition-colors hover:text-emerald-400">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                  hello@astratech.co.ke
                </a>
              </li>
            </ul>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              SOC &amp; NOC online — 24/7
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-white/50 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Astra Tech Security &amp; IT Solutions. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="#" className="transition-colors hover:text-white/80">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-white/80">Terms of Service</a>
            <a href="#" className="transition-colors hover:text-white/80">SLA</a>
            <a href="#" className="transition-colors hover:text-white/80">Data Protection</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
