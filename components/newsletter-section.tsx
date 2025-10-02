"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SmoothTextReveal } from "@/components/smooth-text-reveal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import { Mail } from "lucide-react"

export function NewsletterSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&h=600&fit=crop"
          alt="Newsletter background"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-20">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto">
            <SmoothTextReveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 transition-all duration-700">
                Subscribe Newsletter
              </h2>
            </SmoothTextReveal>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-6"
            >
              <div className="relative w-full sm:w-96">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="email"
                  placeholder="Email Address"
                  className="pl-12 pr-4 py-6 rounded-full border-0 w-full text-lg"
                />
              </div>
              <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-gray-900 rounded-full px-10 py-6 text-lg font-semibold transition-all hover:shadow-xl hover:scale-105">
                Subscribe
              </Button>
            </motion.div>

            <SmoothTextReveal delay={0.5}>
              <p className="text-white/80 text-sm">You can unsubscribe at any time.</p>
            </SmoothTextReveal>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
