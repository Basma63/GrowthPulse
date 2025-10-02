"use client"

import { Check } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SmoothTextReveal } from "@/components/smooth-text-reveal"
import { motion } from "framer-motion"
import { useState } from "react"

export function AboutSection() {
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayVideo = () => {
    setIsPlaying(true)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Section */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full bg-gray-200 rounded-3xl -z-10" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gray-900">
                {!isPlaying ? (
                  <>
                    <img
                      src="https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1hcmtldGluZ3xlbnwwfHwwfHx8MA%3D%3D"
                      alt="Professional consultation"
                      className="w-full h-auto"
                    />
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      onClick={handlePlayVideo}
                      className="absolute inset-0 flex items-center justify-center bg-black/20 cursor-pointer"
                    >
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full border-4 border-dashed border-white/50 animate-spin-slow absolute inset-0" />
                        <div className="w-20 h-20 rounded-full bg-[#7ED957] flex items-center justify-center">
                          <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </motion.div>
                    <div className="absolute bottom-6 left-6 bg-white px-4 py-2 rounded-full text-sm font-semibold">
                      Watch Video
                    </div>
                  </>
                ) : (
                  <video
                    className="w-full h-auto"
                    controls
                    autoPlay
                    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                  >
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Content Section */}
          <div>
            <ScrollReveal delay={0.2}>
              <SmoothTextReveal delay={0.1}>
                <div className="inline-block px-4 py-2 bg-[#E8F5E0] text-[#7ED957] rounded-full text-sm font-semibold mb-4">
                  ABOUT US
                </div>
              </SmoothTextReveal>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <SmoothTextReveal delay={0.2} as="h2">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight transition-all duration-700">
                  Your Growth Partner in <span className="text-[#7ED957]">Digital Marketing</span>
                </h2>
              </SmoothTextReveal>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <SmoothTextReveal delay={0.3}>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  We're a full-service marketing agency specializing in digital strategy, brand development, and
                  performance marketing that drives real business results.
                </p>
              </SmoothTextReveal>
            </ScrollReveal>

            <div className="space-y-4">
              <ScrollReveal delay={0.5}>
                <SmoothTextReveal delay={0.4}>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#7ED957] flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700">Data-driven strategies that maximize ROI and accelerate growth</p>
                  </div>
                </SmoothTextReveal>
              </ScrollReveal>

              <ScrollReveal delay={0.6}>
                <SmoothTextReveal delay={0.5}>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#7ED957] flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700">Scalable solutions that adapt to your business needs and goals</p>
                  </div>
                </SmoothTextReveal>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
