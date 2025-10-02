"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SmoothTextReveal } from "@/components/smooth-text-reveal"
import { motion } from "framer-motion"
import { Calendar } from "lucide-react"

export function NewsSection() {
  const news = [
    {
      date: "March 20, 2023",
      title: "Create a series of blog posts discussing common interview",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
    },
    {
      date: "March 19, 2023",
      title: "Explore the concept of personal branding and its impact on",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop",
    },
    {
      date: "March 18, 2023",
      title: "Feature interviews with employees from top companies",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=400&fit=crop",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <SmoothTextReveal delay={0.1}>
              <div className="inline-block px-4 py-2 bg-[#E8F5E0] text-[#7ED957] rounded-full text-sm font-semibold mb-4">
                MEDIA
              </div>
            </SmoothTextReveal>
            <SmoothTextReveal delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 transition-all duration-700">Latest News</h2>
            </SmoothTextReveal>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <ScrollReveal key={index} delay={index * 0.2}>
              <motion.div whileHover={{ y: -10 }} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-3xl mb-6 aspect-[4/3]">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <SmoothTextReveal delay={0.3 + index * 0.1}>
                  <div className="flex items-center gap-2 text-gray-600 mb-3">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{item.date}</span>
                  </div>
                </SmoothTextReveal>
                <SmoothTextReveal delay={0.4 + index * 0.1}>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#7ED957] transition-all duration-700 leading-tight">
                    {item.title}
                  </h3>
                </SmoothTextReveal>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
