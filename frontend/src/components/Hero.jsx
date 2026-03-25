import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <>
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20 pb-8 md:pb-12 px-4 sm:px-6 lg:px-8"
      >
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-30" style={{ opacity: 0.7 }}>
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-lightest via-white to-white" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-light opacity-10 rounded-full blur-3xl" />
      </div>

      <motion.div
        className="max-w-4xl mx-auto text-center opacity-90"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Headline */}
        <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
          Welcome to <span className="text-emerald-dark">SMCE</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-600 mb-8 md:mb-12 leading-relaxed"
        >
          Siddaganga Institute of Technology - Excellence in Education, Innovation in Research
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-8 md:mb-12">
          <button className="px-6 md:px-8 py-3 md:py-4 bg-emerald-dark text-white rounded-lg font-semibold hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group opacity-85" style={{boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'}} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)'}>
            Know More
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-6 md:px-8 py-3 md:py-4 bg-emerald-dark text-white rounded-lg font-semibold hover:-translate-y-1 transition-all duration-300 opacity-85" style={{boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'}} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)'}>
            Explore CGPTC
          </button>
          <button className="px-6 md:px-8 py-3 md:py-4 bg-emerald-dark text-white rounded-lg font-semibold hover:-translate-y-1 transition-all duration-300 opacity-85" style={{boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'}} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)'}>
            Explore More
          </button>
        </motion.div>

        {/* Play Button */}
        <motion.div variants={itemVariants} className="flex justify-center">
          <button className="w-16 h-16 md:w-20 md:h-20 bg-emerald-dark rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300 group opacity-85" style={{boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'}} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)'}>
            <svg
              className="w-6 h-6 md:w-8 md:h-8 ml-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
          </button>
        </motion.div>
      </motion.div>
    </section>
    </>
  )
}

export default Hero
