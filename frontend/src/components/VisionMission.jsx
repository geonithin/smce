import { motion } from 'framer-motion'
import { HiSparkles, HiLightBulb } from 'react-icons/hi'

const VisionMission = () => {
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  }

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Vision & Mission</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Committed to excellence in engineering education and research
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Vision */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-soft hover:shadow-medium transition-shadow p-8"
          >
            <div className="flex items-start mb-4">
              <HiSparkles className="w-8 h-8 text-emerald-dark flex-shrink-0" />
              <h3 className="text-2xl font-bold text-emerald-dark ml-4">Vision</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To be a leading institution of engineering and technology excellence, fostering innovation, creativity, and critical thinking among students, and contributing significantly to societal development through research and sustainable practices.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-soft hover:shadow-medium transition-shadow p-8"
          >
            <div className="flex items-start mb-4">
              <HiLightBulb className="w-8 h-8 text-emerald-dark flex-shrink-0" />
              <h3 className="text-2xl font-bold text-emerald-dark ml-4">Mission</h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              To impart quality education that develops technically sound and socially responsible engineers, prepare graduates for professional excellence and lifelong learning, and promote research that addresses real-world challenges and industry needs.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default VisionMission
