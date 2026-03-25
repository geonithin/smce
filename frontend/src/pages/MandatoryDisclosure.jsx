import { motion } from 'framer-motion'

const MandatoryDisclosure = () => {
  const disclosures = [
    { category: 'Accreditation', details: 'NAAC Accredited | NBA Accredited Programs' },
    { category: 'Faculty Details', details: 'Available on official website' },
    { category: 'Infrastructure', details: 'Details of campus facilities and amenities' },
    { category: 'Grievance Redressal', details: 'Mechanism for addressing student concerns' },
    { category: 'Examination Patterns', details: 'Detailed examination regulations' },
    { category: 'Financial Information', details: 'Fee structure and financial transparency' },
  ]

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12"
        >
          <h1 className="text-4xl font-bold text-emerald-dark mb-4">Mandatory Disclosure</h1>
          <p className="text-gray-600 mb-12">
            As per regulatory requirements, the following information is disclosed to the public:
          </p>

          <div className="space-y-4">
            {disclosures.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white border border-emerald-light rounded-lg p-6 hover:shadow-soft transition-all"
              >
                <h3 className="font-semibold text-emerald-dark text-lg mb-2">{item.category}</h3>
                <p className="text-gray-600 text-sm">{item.details}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6"
          >
            <p className="text-blue-900 font-semibold mb-2">Information Access</p>
            <p className="text-blue-800 text-sm">
              For complete mandatory disclosure information, visit our official website or contact the admission office.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default MandatoryDisclosure
