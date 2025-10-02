"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SmoothTextReveal } from "@/components/smooth-text-reveal"
import { AnimatedCounter } from "@/components/animated-counter"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

export function StatsSection() {
  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "1200+", label: "Campaigns Launched" },
    { number: "250%", label: "Average ROI Increase" },
  ]

  const industries = ["Digital Strategy", "Brand Development", "Performance Marketing", "Creative Design"]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white border-2 border-gray-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 transition-all duration-700">
                  <AnimatedCounter value={stat.number} />
                </div>
                <SmoothTextReveal delay={0.3 + index * 0.1}>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </SmoothTextReveal>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Diagonal Industry Banner */}
        <ScrollReveal delay={0.4}>
          <div className="relative h-32 overflow-hidden">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-[#7ED957] to-[#A8E86D] transform -skew-y-2 flex items-center justify-around px-8"
            >
              {industries.map((industry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-2"
                >
                  <Sparkles className="w-5 h-5 text-white/70" />
                  <span className="text-xl md:text-2xl font-bold text-gray-900 transition-all duration-700">
                    {industry}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
