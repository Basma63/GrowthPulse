"use client"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { StatsSection } from "@/components/stats-section"
import { WhyChooseSection } from "@/components/why-choose-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { IndustriesSection } from "@/components/industries-section"
import { ResearchingSection } from "@/components/researching-section"
import { TeamSection } from "@/components/team-section"
import { NewsSection } from "@/components/news-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <WhyChooseSection />
      <HowItWorksSection />
      <IndustriesSection />
      <ResearchingSection />
      <TeamSection />
      <NewsSection />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
