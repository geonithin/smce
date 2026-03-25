import { motion } from 'framer-motion'
import { HiLightBulb, HiUserGroup, HiFire, HiHeart } from 'react-icons/hi'

const LifeAtSMCE = () => {
  const aspects = [
    { icon: HiLightBulb, title: 'Clubs & Societies', desc: 'Over 40+ student clubs covering technical and cultural interests' },
    { icon: HiUserGroup, title: 'Student Life', desc: 'Community building through events, workshops, and collaborative projects' },
    { icon: HiFire, title: 'Sports', desc: 'State-of-the-art sports complex with facilities for various sports' },
    { icon: HiHeart, title: 'Wellness', desc: 'Comprehensive support for physical, mental, and emotional well-being' },
  ]

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12"
        >
          <h1 className="text-4xl font-bold text-emerald-dark mb-8">Life @ SMCE</h1>
          
          <p className="text-gray-600 mb-12 leading-relaxed">
            Beyond academics, SMCE offers a vibrant campus life with numerous opportunities for personal growth, 
            networking, and holistic development. Our students engage in a wide range of activities that help them 
            develop leadership skills and lifelong friendships.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aspects.map((aspect, index) => {
              const Icon = aspect.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-emerald-lightest rounded-lg p-6 border border-emerald-light"
                >
                  <Icon className="w-8 h-8 text-emerald-dark mb-4" />
                  <h3 className="font-semibold text-emerald-dark text-lg mb-2">{aspect.title}</h3>
                  <p className="text-gray-600 text-sm">{aspect.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default LifeAtSMCE
