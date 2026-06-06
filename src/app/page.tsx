import { HeroSection } from "@/components/landing/hero-section";
import { StickyCTA } from "@/components/landing/sticky-cta";
import { PosterSection } from "@/components/landing/poster-section";
import { PainSection } from "@/components/landing/pain-section";
import { SolutionSection } from "@/components/landing/solution-section";
import { WhatYouNeed } from "@/components/landing/what-you-need";
import { HowItWorks } from "@/components/landing/how-it-works";
import { EarningsSection } from "@/components/landing/earnings-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { FAQSection } from "@/components/landing/faq-section";
import { FinalCTA } from "@/components/landing/final-cta";
import { LeadModalProvider } from "@/components/landing/lead-modal";

export default function Home() {
  return (
    <LeadModalProvider>
      <main className="flex flex-col min-h-screen">
        <StickyCTA />
        <HeroSection />
        <PosterSection />
        <PainSection />
        <SolutionSection />
        <WhatYouNeed />
        <HowItWorks />
        <EarningsSection />
        <TestimonialsSection />
        <FAQSection />
        <FinalCTA />
      </main>
    </LeadModalProvider>
  );
}
