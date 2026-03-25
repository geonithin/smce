import { motion } from 'framer-motion'
import { HiLockOpen } from 'react-icons/hi'

const CampusLogin = () => {
  return (
    <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-emerald-dark to-emerald-dark/90 rounded-2xl shadow-medium p-8 md:p-12 text-center"
        >
          <HiLockOpen className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-emerald-lightest" />
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Campus Portal Access</h2>
          <p className="text-emerald-lightest text-sm md:text-base mb-6">
            Access course materials, grades, and resources from anywhere
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-emerald-dark px-8 py-3 md:py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            Login to Portal
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default CampusLogin
