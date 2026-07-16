"use client";

import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { TrustBar } from "@/components/site/trust-bar";
import { Services } from "@/components/site/services";
import { WhyUs } from "@/components/site/why-us";
import { Stats } from "@/components/site/stats";
import { About } from "@/components/site/about";
import { Process } from "@/components/site/process";
import { Industries } from "@/components/site/industries";
import { Testimonials } from "@/components/site/testimonials";
import { Team } from "@/components/site/team";
import { Pricing } from "@/components/site/pricing";
import { Faq } from "@/components/site/faq";
import { CtaBanner } from "@/components/site/cta";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { Chatbot } from "@/components/site/chatbot";
import { BackToTop } from "@/components/site/back-to-top";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <Stats />
        <About />
        <Process />
        <Industries />
        <Testimonials />
        <Team />
        <Pricing />
        <Faq />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
      <BackToTop />
    </div>
  );
}
