"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { AnimatedCounter } from "@/components/animated-counter"
import { motion } from "framer-motion"
import { Megaphone, Search, Share2, PenTool, BarChart3, Target, Mail, Video } from "lucide-react"
import { useState } from "react"

export function IndustriesSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const industries = [
    { icon: Megaphone, name: "Social Media", staffs: "2853" },
    { icon: Search, name: "SEO", staffs: "2256" },
    { icon: Share2, name: "Content Marketing", staffs: "1408" },
    { icon: PenTool, name: "Branding", staffs: "1740" },
    { icon: BarChart3, name: "Analytics", staffs: "3948" },
    { icon: Target, name: "PPC Advertising", staffs: "2984" },
    { icon: Mail, name: "Email Marketing", staffs: "4509" },
    { icon: Video, name: "Video Production", staffs: "1039" },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-[#E8F5E0] text-[#7ED957] rounded-full text-sm font-semibold mb-4">
              SERVICES
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 transition-all duration-500">
              Our Marketing Services
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {industries.map((industry, index) => {
            const isHovered = hoveredIndex === index

            return (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(null)}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className={`rounded-3xl p-8 text-center transition-all duration-300 ${
                    isHovered
                      ? "bg-gradient-to-br from-[#2D5F4F] to-[#3A6F5C] text-white shadow-xl"
                      : "bg-white border-2 border-gray-100 hover:border-[#7ED957] hover:shadow-lg"
                  }`}
                >
                  <div
                    className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                      isHovered ? "bg-white/20" : "bg-gray-50"
                    }`}
                  >
                    <industry.icon
                      className={`w-8 h-8 transition-colors ${isHovered ? "text-white" : "text-gray-900"}`}
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3
                    className={`text-xl font-bold mb-2 transition-all duration-500 ${isHovered ? "text-white" : "text-gray-900"}`}
                  >
                    {industry.name}
                  </h3>
                  <p className={`text-sm transition-colors ${isHovered ? "text-white/80" : "text-gray-600"}`}>
                    <AnimatedCounter value={industry.staffs} /> Projects
                  </p>
                </motion.div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
