import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi'

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const images = [
    { id: 1, title: 'Campus Main Building', category: 'Campus' },
    { id: 2, title: 'Student Activity', category: 'Events' },
    { id: 3, title: 'Lab Work', category: 'Academics' },
    { id: 4, title: 'Sports Arena', category: 'Sports' },
    { id: 5, title: 'Auditorium', category: 'Facilities' },
    { id: 6, title: 'Library', category: 'Facilities' },
    { id: 7, title: 'Graduation Ceremony', category: 'Events' },
    { id: 8, title: 'Research Center', category: 'Academics' },
  ]

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Campus Gallery</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore the vibrant life and incredible facilities at SMCE
          </p>
        </motion.div>

        {/* Image Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6"
        >
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedIndex(index)}
              className="relative overflow-hidden rounded-lg cursor-pointer group aspect-square"
            >
              {/* Placeholder Image */}
              <div className="w-full h-full bg-gradient-to-br from-emerald-dark to-emerald-light opacity-80 flex items-center justify-center">
                <span className="text-white text-center font-semibold text-sm px-2">{image.title}</span>
              </div>

              {/* Hover Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"
              >
                <svg
                  className="w-8 h-8 md:w-12 md:h-12 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.5 1.5H4.75A3.25 3.25 0 001.5 4.75v10.5a3.25 3.25 0 003.25 3.25h10.5a3.25 3.25 0 003.25-3.25V9.5" />
                  <path d="M13.5 1.5l5 5" />
                  <path d="M13.5 6.5h5v-5" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              >
                <HiX className="w-8 h-8" />
              </button>

              {/* Image Display */}
              <div className="bg-gradient-to-br from-emerald-dark to-emerald-light aspect-video rounded-lg flex items-center justify-center mb-4">
                <div className="text-center text-white">
                  <p className="text-lg md:text-2xl font-semibold mb-2">{images[selectedIndex].title}</p>
                  <p className="text-sm opacity-80">{images[selectedIndex].category}</p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <button
                  onClick={() => setSelectedIndex((selectedIndex - 1 + images.length) % images.length)}
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  <HiChevronLeft className="w-8 h-8" />
                </button>
                <span className="text-white text-sm">
                  {selectedIndex + 1} / {images.length}
                </span>
                <button
                  onClick={() => setSelectedIndex((selectedIndex + 1) % images.length)}
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  <HiChevronRight className="w-8 h-8" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
