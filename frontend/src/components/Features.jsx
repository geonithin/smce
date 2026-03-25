import { motion } from 'framer-motion'
import {
  HiCode,
  HiChip,
  HiBeaker,
  HiUser,
  HiGlobeAlt,
  HiAcademicCap,
} from 'react-icons/hi'

const Features = () => {
  const features = [
    {
      icon: HiCode,
      title: 'Advanced Curriculum',
      description: 'Industry-aligned programs with cutting-edge technologies and practices'
    },
    {
      icon: HiChip,
      title: 'Modern Infrastructure',
      description: 'State-of-the-art labs, facilities, and learning spaces'
    },
    {
      icon: HiBeaker,
      title: 'Research Excellence',
      description: 'Strong focus on innovation with numerous research centers'
    },
    {
      icon: HiUser,
      title: 'Expert Faculty',
      description: 'Experienced educators and researchers with industry background'
    },
    {
      icon: HiGlobeAlt,
      title: 'Global Exposure',
      description: 'International collaborations and exchange programs'
    },
    {
      icon: HiAcademicCap,
      title: 'Student Development',
      description: 'Comprehensive programs for holistic student development'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose SMCE</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive features designed for student success and academic excellence
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: 'var(--shadow-medium)' }}
                className="bg-white rounded-xl shadow-soft p-6 hover:shadow-medium transition-all duration-300 border border-gray-100"
              >
                <Icon className="w-10 h-10 text-emerald-dark mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
