"use client"

import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram, Apple } from "lucide-react"
import { motion } from "framer-motion"

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#7ED957] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" stroke="white" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-2xl font-bold">JobAway</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Since 2018, JobAway has connecting hospitality workers to thousands of business, private events and
              universities.
            </p>
            <div className="flex gap-3 mb-6">
              <motion.div
                whileHover={{ scale: 1.1, backgroundColor: "#7ED957" }}
                className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Apple className="w-6 h-6" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1, backgroundColor: "#7ED957" }}
                className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
              </motion.div>
            </div>
          </motion.div>

          {/* For Workers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-4">For Workers</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Find Work
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Jobs in Dubai
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Jobs in Virginia
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Jobs in California
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Jobs in Alaska
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* For Business */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-4">For Business</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Merchandising
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Hospitality Staff
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  General Labour
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Car Drivers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Bus Driver
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Company & Help */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-3 mb-6">
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Career
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-gray-400 hover:text-[#7ED957] transition-colors">
                  Clients
                </Link>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2025 JobAway. All rights reserved.</p>
          <div className="flex gap-4">
            <motion.a
              whileHover={{ scale: 1.2, color: "#7ED957" }}
              href="#"
              className="text-gray-400 transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: "#7ED957" }}
              href="#"
              className="text-gray-400 transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: "#7ED957" }}
              href="#"
              className="text-gray-400 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: "#7ED957" }}
              href="#"
              className="text-gray-400 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  )
}
