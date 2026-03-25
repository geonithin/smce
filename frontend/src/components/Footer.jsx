import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronUp } from 'react-icons/hi'

const Footer = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  const footerSections = [
    {
      title: 'Quick Links 1',
      links: ['Programs', 'Faculty', 'Admissions', 'News'],
    },
    {
      title: 'Quick Links 2',
      links: ['Library', 'Hostels', 'Sports', 'Clubs'],
    },
    {
      title: 'Downloads',
      links: ['Prospectus', 'Fee Structure', 'Student Handbook', 'Forms'],
    },
    {
      title: 'Video Tour',
      links: ['Campus Tour', 'Facilities', 'Student Life', 'Research'],
    },
  ]

  return (
    <footer className="relative">
      {/* Expandable Footer Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="bg-gray-900 text-white overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              {/* Desktop Grid Layout */}
              <div className="hidden md:grid grid-cols-4 gap-8 mb-8">
                {footerSections.map((section, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <h4 className="font-semibold text-lg mb-4 text-emerald-light">
                      {section.title}
                    </h4>
                    <ul className="space-y-2">
                      {section.links.map((link, linkIdx) => (
                        <li key={linkIdx}>
                          <a
                            href="#"
                            className="text-gray-400 hover:text-emerald-light transition-colors text-sm"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              {/* Mobile Accordion Layout */}
              <div className="md:hidden space-y-4">
                {footerSections.map((section, idx) => (
                  <motion.details
                    key={idx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group border border-gray-700 rounded-lg"
                  >
                    <summary className="px-4 py-3 font-semibold text-emerald-light cursor-pointer flex justify-between items-center">
                      {section.title}
                      <HiChevronUp className="w-4 h-4 group-open:rotate-180 transition-transform" />
                    </summary>
                    <div className="px-4 py-3 border-t border-gray-700 space-y-2 bg-gray-800 bg-opacity-50">
                      {section.links.map((link, linkIdx) => (
                        <a
                          key={linkIdx}
                          href="#"
                          className="text-gray-400 hover:text-emerald-light transition-colors text-sm block"
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  </motion.details>
                ))}
              </div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="border-t border-gray-700 pt-8 mt-8"
              >
                <h4 className="font-semibold text-lg mb-4 text-emerald-light">Contact Info</h4>
                <div className="space-y-2 text-gray-400 text-sm">
                  <p>📍 Tumkur Road, Bangalore, Karnataka 562103</p>
                  <p>📞 +91-XXXXXXXXXX</p>
                  <p>📧 info@smce.ac.in</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal Footer Bar */}
      <div className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4 md:py-6">
            <div className="text-xs md:text-sm text-gray-400">
              © 2024 Siddaganga Institute of Technology. All rights reserved.
            </div>

            {/* Expand Button */}
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-3 md:px-4 py-2 bg-emerald-dark hover:bg-emerald-light text-white rounded-full transition-colors font-medium text-sm"
            >
              {isExpanded ? 'Less' : 'More'}
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <HiChevronUp className="w-4 h-4" />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
