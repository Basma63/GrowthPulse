"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { FloatingBadge } from "@/components/floating-badge"
import { motion } from "framer-motion"
import { TypewriterText } from "@/components/typewriter-text"

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#2D5F4F] via-[#3A6F5C] to-[#2D5F4F] overflow-hidden pt-32 pb-20">
      <FloatingBadge
        image="/professional-woman-smiling.png"
        label="Social Media"
        color="lime"
        className="absolute top-40 left-[3%]"
        delay={0}
      />
      <FloatingBadge
        image="/professional-man-glasses.png"
        label="SEO Expert"
        color="yellow"
        className="absolute top-32 right-[10%]"
        delay={0.2}
      />
      <FloatingBadge
        image="/professional-man-smiling.png"
        label="Content"
        color="cyan"
        className="absolute bottom-40 left-[6%]"
        delay={0.4}
      />
      <FloatingBadge
        image="/curly-haired-woman.png"
        label="Branding"
        color="orange"
        className="absolute top-[50%] right-[4%]"
        delay={0.6}
      />
 
      <FloatingBadge
        image="/winter-hat-person.png"
        label="Strategy"
        color="purple"
        className="absolute bottom-20 right-[8%]"
        delay={1}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight text-balance transition-all duration-700">
              <TypewriterText text="Transform Your Brand With Data-Driven Marketing" speed={50} />
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            We help businesses grow through strategic marketing, compelling content, and measurable results. From SEO to
            social media, we've got you covered.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-gray-900 rounded-full px-8 py-6 text-lg font-semibold flex items-center gap-2 transition-all hover:shadow-xl hover:scale-105">
              Get Started <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              className="bg-white hover:bg-gray-50 text-gray-900 rounded-full px-8 py-6 text-lg font-semibold border-2 transition-all hover:shadow-xl hover:scale-105"
            >
              View Our Work
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
