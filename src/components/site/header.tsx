"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, ChevronDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Astra", href: "#why-us" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Industries", href: "#industries" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "glass border-b border-border/60 shadow-premium"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="focus-ring rounded-lg" aria-label="Astra Tech home">
            <Logo />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-colors focus-ring",
                  activeSection === link.href.slice(1)
                    ? "text-primary"
                    : "text-foreground/70 hover:text-foreground",
                )}
              >
                {link.label}
                {activeSection === link.href.slice(1) && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+254700000000"
              className="hidden items-center gap-2 rounded-full border border-border/60 px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary md:flex"
            >
              <Phone className="h-3.5 w-3.5" />
              +254 700 000 000
            </a>
            <Button asChild size="sm" className="hidden sm:inline-flex shadow-glow">
              <a href="#contact">
                Get a Quote
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </a>
            </Button>

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-sm p-0">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
                    <Logo />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close menu"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                  <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
                    {navLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                      >
                        {link.label}
                        <ChevronDown className="h-4 w-4 -rotate-90 text-muted-foreground" />
                      </a>
                    ))}
                  </nav>
                  <div className="space-y-3 border-t border-border/60 p-5">
                    <Button asChild className="w-full">
                      <a href="#contact" onClick={() => setMobileOpen(false)}>
                        Get a Free Quote
                        <ArrowRight className="ml-1.5 h-4 w-4" />
                      </a>
                    </Button>
                    <div className="space-y-2 pt-2 text-sm">
                      <a href="tel:+254700000000" className="flex items-center gap-2.5 text-muted-foreground hover:text-primary">
                        <Phone className="h-4 w-4" /> +254 700 000 000
                      </a>
                      <a href="mailto:hello@astratech.co.ke" className="flex items-center gap-2.5 text-muted-foreground hover:text-primary">
                        <Mail className="h-4 w-4" /> hello@astratech.co.ke
                      </a>
                      <p className="flex items-center gap-2.5 text-muted-foreground">
                        <MapPin className="h-4 w-4" /> Westlands, Nairobi, Kenya
                      </p>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}

function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="relative overflow-hidden bg-foreground text-background"
        >
          <div className="bg-grid-dark absolute inset-0 opacity-30" />
          <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
            <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                SOC &amp; NOC operating 24/7 across Kenya
              </span>
              <span className="hidden items-center gap-1.5 text-background/70 sm:flex">
                <MapPin className="h-3 w-3" /> Westlands, Nairobi
              </span>
              <a href="tel:+254700000000" className="hidden items-center gap-1.5 text-background/70 transition-colors hover:text-background sm:flex">
                <Phone className="h-3 w-3" /> +254 700 000 000
              </a>
            </div>
            <a
              href="#contact"
              className="hidden items-center gap-1 font-semibold text-emerald-400 transition-colors hover:text-emerald-300 sm:flex"
            >
              Free security assessment <ArrowRight className="h-3 w-3" />
            </a>
            <button
              onClick={() => setVisible(false)}
              className="rounded p-0.5 text-background/60 transition-colors hover:text-background"
              aria-label="Dismiss announcement"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
