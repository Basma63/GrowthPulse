"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown, Search } from "lucide-react"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.98])
  const headerY = useTransform(scrollY, [0, 100], [0, -5])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      style={{ opacity: headerOpacity, y: headerY }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/98 backdrop-blur-md shadow-lg" : "bg-white/95 backdrop-blur-sm shadow-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between h-20 rounded-full bg-white my-4 px-6 shadow-md"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#7ED957] flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="white" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gray-900">GrowthPulse</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-[#7ED957] font-medium flex items-center gap-1 relative group">
              Home <ChevronDown className="w-4 h-4" />
              <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-[#7ED957] scale-x-100 transition-transform" />
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              About
            </Link>
            <Link
              href="/solutions"
              className="text-gray-700 hover:text-gray-900 font-medium flex items-center gap-1 transition-colors"
            >
              Solutions 
            </Link>
            <Link
              href="/pages"
              className="text-gray-700 hover:text-gray-900 font-medium flex items-center gap-1 transition-colors"
            >
              Pages 
            </Link>
            <Link
              href="/blog"
              className="text-gray-700 hover:text-gray-900 font-medium flex items-center gap-1 transition-colors"
            >
              Blog 
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-4">
          
           
            <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-white rounded-full px-6 transition-all hover:shadow-lg hover:scale-105">
              Start Growing
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </motion.div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden bg-white rounded-2xl shadow-lg p-6 mb-4"
          >
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-[#7ED957] font-medium">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 font-medium">
                About
              </Link>
              <Link href="/solutions" className="text-gray-700 font-medium">
                Solutions
              </Link>
              <Link href="/pages" className="text-gray-700 font-medium">
                Pages
              </Link>
              <Link href="/blog" className="text-gray-700 font-medium">
                Blog
              </Link>
              <Link href="/contact" className="text-gray-700 font-medium">
                Contact
              </Link>
              <Link href="/login" className="text-gray-700 font-medium">
                Log In
              </Link>
              <Button className="bg-[#7ED957] hover:bg-[#6BC847] text-white rounded-full">Start Growing</Button>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
