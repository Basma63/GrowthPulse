"use client"

import { Users, Briefcase } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SmoothTextReveal } from "@/components/smooth-text-reveal"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

export function HowItWorksSection() {
  const [activeTab, setActiveTab] = useState<"clients" | "agency">("clients")

  const clientSteps = [
    {
      number: "1",
      title: "Book a Free Consultation",
      description: "Schedule a discovery call with our marketing experts to discuss your business goals and challenges.",
    },
    {
      number: "2",
      title: "Get a Tailored Strategy",
      description: "We craft a customized marketing plan designed to boost your brand visibility and ROI.",
    },
    {
      number: "3",
      title: "Launch & Grow",
      description: "Watch your campaigns go live and enjoy measurable growth with ongoing optimization and support.",
    },
  ]

  const agencySteps = [
    {
      number: "1",
      title: "Research & Market Analysis",
      description: "Our team studies your industry, competitors, and audience to uncover the best opportunities.",
    },
    {
      number: "2",
      title: "Creative Campaign Design",
      description: "From social media ads to SEO, we design impactful campaigns that align with your brand.",
    },
    {
      number: "3",
      title: "Data-Driven Results",
      description: "We track, analyze, and optimize campaigns to maximize performance and deliver transparent reports.",
    },
  ]

  const currentSteps = activeTab === "clients" ? clientSteps : agencySteps

  return (
    <section className="py-20 bg-gradient-to-br from-[#2D5F4F] to-[#3A6F5C]">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <SmoothTextReveal delay={0.1}>
              <div className="inline-block px-4 py-2 bg-[#7ED957]/20 text-[#7ED957] rounded-full text-sm font-semibold mb-4">
                OUR PROCESS
              </div>
            </SmoothTextReveal>
            <SmoothTextReveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 transition-all duration-700">
                How We Drive Growth
              </h2>
            </SmoothTextReveal>

            {/* Tab Buttons */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab("clients")}
                className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all ${
                  activeTab === "clients"
                    ? "bg-[#7ED957] text-gray-900"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <Users className="w-5 h-5" />
                For Clients
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab("agency")}
                className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all ${
                  activeTab === "agency"
                    ? "bg-[#7ED957] text-gray-900"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <Briefcase className="w-5 h-5" />
                Our Workflow
              </motion.button>
            </div>
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {currentSteps.map((step, index) => (
              <motion.div
                key={`${activeTab}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-[#234A3C] rounded-3xl p-8 hover:bg-[#2A5647] transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-[#7ED957] flex items-center justify-center text-2xl font-bold text-gray-900 mb-6">
                  {step.number}
                </div>
                <SmoothTextReveal delay={0.3 + index * 0.1}>
                  <h3 className="text-2xl font-bold text-white mb-4 transition-all duration-700">
                    {step.title}
                  </h3>
                </SmoothTextReveal>
                <SmoothTextReveal delay={0.4 + index * 0.1}>
                  <p className="text-white/80 leading-relaxed">{step.description}</p>
                </SmoothTextReveal>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
