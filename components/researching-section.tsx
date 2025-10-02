"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SmoothTextReveal } from "@/components/smooth-text-reveal"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function ResearchingSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* خلفية مع صورة تسويقية */}
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 z-10" />
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1920&h=600&fit=crop"
          alt="Marketing strategy"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-20">
        <ScrollReveal>
          <div className="text-center mb-12">
            <SmoothTextReveal delay={0.1}>
              <div className="inline-block px-4 py-2 bg-[#7ED957]/20 text-[#7ED957] rounded-full text-sm font-semibold mb-4">
                SERVICES
              </div>
            </SmoothTextReveal>
            <SmoothTextReveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 transition-all duration-700">
                How We Help Businesses Grow
              </h2>
            </SmoothTextReveal>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* كارد البراندات */}
          <ScrollReveal delay={0.2}>
            <motion.div whileHover={{ y: -10 }} className="bg-white rounded-3xl p-8 shadow-xl">
              <SmoothTextReveal delay={0.3}>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 transition-all duration-700">
                  For Established Brands
                </h3>
              </SmoothTextReveal>
              <SmoothTextReveal delay={0.4}>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Elevate your brand with powerful digital campaigns, social media growth, and performance-driven ads.
                </p>
              </SmoothTextReveal>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop"
                alt="Brands marketing"
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-gray-900 rounded-full px-8 w-full">
                Boost My Brand
              </Button>
            </motion.div>
          </ScrollReveal>

          {/* كارد الشركات الناشئة */}
          <ScrollReveal delay={0.4}>
            <motion.div whileHover={{ y: -10 }} className="bg-white rounded-3xl p-8 shadow-xl">
              <SmoothTextReveal delay={0.5}>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 transition-all duration-700">
                  For Startups & Small Business
                </h3>
              </SmoothTextReveal>
              <SmoothTextReveal delay={0.6}>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  From branding to lead generation, we help startups grow faster with smart and affordable marketing.
                </p>
              </SmoothTextReveal>
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop"
                alt="Startup marketing"
                className="w-full h-48 object-cover rounded-2xl mb-6"
              />
              <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-gray-900 rounded-full px-8 w-full">
                Grow My Business
              </Button>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
