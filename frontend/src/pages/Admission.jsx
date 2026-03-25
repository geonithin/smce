import { motion } from 'framer-motion'

const Admission = () => {
  const steps = [
    { step: '1', title: 'Application', desc: 'Complete the admission form with required documents' },
    { step: '2', title: 'Entrance Exam', desc: 'Appear for the entrance examination' },
    { step: '3', title: 'Merit List', desc: 'Wait for the merit list announcement' },
    { step: '4', title: 'Counseling', desc: 'Attend counseling and choose your course' },
    { step: '5', title: 'Admission', desc: 'Complete the admission and enrollment process' },
  ]

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12"
        >
          <h1 className="text-4xl font-bold text-emerald-dark mb-4">Admission Process</h1>
          <p className="text-gray-600 mb-12">
            Follow these simple steps to apply for admission at SMCE
          </p>

          <div className="space-y-6">
            {steps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 md:gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-dark rounded-full flex items-center justify-center text-white font-bold">
                  {item.step}
                </div>
                <div className="flex-grow pt-2">
                  <h3 className="font-semibold text-emerald-dark text-lg">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 bg-emerald-lightest rounded-lg p-6 border border-emerald-light"
          >
            <p className="text-emerald-dark font-semibold mb-2">Important Dates</p>
            <p className="text-gray-600 text-sm">
              Application Deadline: March 31, 2024 | Result Date: April 15, 2024
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Admission
