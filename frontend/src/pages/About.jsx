import { motion } from 'framer-motion'

const About = () => {
  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12"
        >
          <h1 className="text-4xl font-bold text-emerald-dark mb-6">About Us</h1>
          <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
            <p>
              Siddaganga Institute of Technology (SMCE) is a premier engineering institution located in Bangalore, 
              dedicated to providing quality education and fostering research excellence.
            </p>
            <p>
              With a strong commitment to academic excellence, innovation, and character building, SMCE has established 
              itself as a leading center of engineering education in India.
            </p>
            <p>
              Our state-of-the-art facilities, experienced faculty, and industry collaborations ensure that our students 
              are well-prepared for the challenges of the modern world.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
