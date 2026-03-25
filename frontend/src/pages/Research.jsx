import { motion } from 'framer-motion'

const Research = () => {
  const centers = [
    'Advanced Computing Research Center',
    'Renewable Energy Research Lab',
    'Materials Science Laboratory',
    'Biotechnology Research Center',
  ]

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12"
        >
          <h1 className="text-4xl font-bold text-emerald-dark mb-8">Research & Innovation</h1>
          
          <p className="text-gray-600 mb-8 leading-relaxed">
            SMCE is committed to advancing knowledge through cutting-edge research and innovation. 
            Our research initiatives address real-world challenges and contribute to sustainable development.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Research Centers</h2>
          <div className="space-y-4">
            {centers.map((center, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-emerald-light rounded-lg p-6 hover:shadow-soft transition-all"
              >
                <p className="font-semibold text-emerald-dark">{center}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Research
