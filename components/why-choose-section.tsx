"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SmoothTextReveal } from "@/components/smooth-text-reveal"
import { Lightbulb, Rocket, Award } from "lucide-react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function WhyChooseSection() {
  const features = [
    {
      icon: Lightbulb,
      title: "Creative Excellence",
      description:
        "Our team of creative experts crafts compelling campaigns that capture attention and drive engagement across all channels.",
    },
    {
      icon: Rocket,
      title: "Results-Driven",
      description:
        "We focus on measurable outcomes and ROI, using data analytics to optimize every campaign for maximum performance.",
    },
    {
      icon: Award,
      title: "Proven Track Record",
      description:
        "With hundreds of successful campaigns and satisfied clients, we have the experience to take your brand to the next level.",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <SmoothTextReveal delay={0.1}>
              <div className="inline-block px-4 py-2 bg-[#E8F5E0] text-[#7ED957] rounded-full text-sm font-semibold mb-4">
                WHY US
              </div>
            </SmoothTextReveal>
            <SmoothTextReveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 transition-all duration-700">
                Why Choose Us
              </h2>
            </SmoothTextReveal>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ScrollReveal key={index} delay={index * 0.2}>
              <motion.div
                whileHover={{ y: -10, backgroundColor: "#7ED957" }}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-[#7ED957] group-hover:bg-white flex items-center justify-center mb-6 transition-colors">
                  <feature.icon className="w-8 h-8 text-white group-hover:text-[#7ED957] transition-colors" />
                </div>
                <SmoothTextReveal delay={0.3 + index * 0.1}>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-white mb-4 transition-all duration-700">
                    {feature.title}
                  </h3>
                </SmoothTextReveal>
                <SmoothTextReveal delay={0.4 + index * 0.1}>
                  <p className="text-gray-600 group-hover:text-white/90 mb-6 transition-colors leading-relaxed">
                    {feature.description}
                  </p>
                </SmoothTextReveal>
                <SmoothTextReveal delay={0.5 + index * 0.1}>
                  <button className="flex items-center gap-2 text-gray-900 group-hover:text-white font-semibold transition-colors">
                    Learn More <ArrowRight className="w-5 h-5" />
                  </button>
                </SmoothTextReveal>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
