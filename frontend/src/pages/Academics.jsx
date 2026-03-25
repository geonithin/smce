import { motion } from 'framer-motion'

const Academics = () => {
  const programs = [
    { name: 'Computer Science', duration: '4 years' },
    { name: 'Electronics & Communication', duration: '4 years' },
    { name: 'Mechanical Engineering', duration: '4 years' },
    { name: 'Civil Engineering', duration: '4 years' },
    { name: 'Electrical Engineering', duration: '4 years' },
  ]

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12"
        >
          <h1 className="text-4xl font-bold text-emerald-dark mb-8">Academics</h1>
          
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Undergraduate Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-emerald-lightest rounded-lg p-6 border border-emerald-light"
              >
                <h3 className="font-semibold text-emerald-dark text-lg">{program.name}</h3>
                <p className="text-gray-600 text-sm mt-2">Duration: {program.duration}</p>
              </motion.div>
            ))}
          </div>

          <p className="text-gray-600 leading-relaxed">
            Our academic programs are designed with industry standards in mind and focus on developing both technical expertise and soft skills. 
            Each program includes practical training, internship opportunities, and research projects to ensure comprehensive learning.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Academics
