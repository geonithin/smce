import { motion } from 'framer-motion'

const PlacementPartners = () => {
  const partners = [
    { name: 'Google', src: '1' },
    { name: 'Microsoft', src: '2' },
    { name: 'Amazon', src: '3' },
    { name: 'Apple', src: '4' },
    { name: 'Meta', src: '5' },
    { name: 'Intel', src: '6' },
    { name: 'Cisco', src: '7' },
    { name: 'IBM', src: '8' },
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Placement Partners</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Leading companies trust SMCE graduates for their talented workforce
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 md:gap-8"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-lg shadow-soft hover:shadow-medium transition-all p-6 md:p-8 flex items-center justify-center min-h-24 md:min-h-32"
            >
              <div className="w-full h-full bg-gradient-to-br from-emerald-lightest to-white rounded flex items-center justify-center overflow-hidden">
                <span className="text-sm md:text-base font-semibold text-emerald-dark text-center px-4">
                  {partner.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default PlacementPartners
