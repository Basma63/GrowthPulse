"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SmoothTextReveal } from "@/components/smooth-text-reveal"
import { motion } from "framer-motion"

export function TeamSection() {
  const team = [
    {
      name: "Tom Oliver",
      role: "Founder",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
    },
    {
      name: "Loenard Barnes",
      role: "Lead Engineer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
    },
    {
      name: "Gilbert Sherman",
      role: "Sale Manager",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
    },
    {
      name: "Franklin Bailey",
      role: "Art Director",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=300&fit=crop",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <SmoothTextReveal delay={0.1}>
              <div className="inline-block px-4 py-2 bg-[#E8F5E0] text-[#7ED957] rounded-full text-sm font-semibold mb-4">
                OUR TEAM
              </div>
            </SmoothTextReveal>
            <SmoothTextReveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 transition-all duration-700">
                Meet The Team
              </h2>
            </SmoothTextReveal>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div whileHover={{ y: -10, scale: 1.05 }} className="text-center">
                <motion.div
                  whileHover={{ rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-full aspect-square rounded-full overflow-hidden mb-4 border-4 border-white shadow-xl"
                >
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <SmoothTextReveal delay={0.3 + index * 0.05}>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 transition-all duration-700">{member.name}</h3>
                </SmoothTextReveal>
                <SmoothTextReveal delay={0.4 + index * 0.05}>
                  <p className="text-gray-600">{member.role}</p>
                </SmoothTextReveal>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
