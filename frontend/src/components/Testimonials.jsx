import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Software Engineer at Google',
      text: 'SMCE provided an excellent foundation in engineering fundamentals and helped me build strong problem-solving skills that proved invaluable in my career.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Data Scientist at Meta',
      text: 'The research opportunities and industry connections at SMCE were instrumental in shaping my career path. The faculty guidance was exceptional throughout.',
      rating: 5,
    },
    {
      name: 'Amit Verma',
      role: 'Product Manager at Amazon',
      text: 'Beyond technical knowledge, SMCE taught us leadership and communication skills that are crucial for success in the industry.',
      rating: 5,
    },
  ]

  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Student Testimonials</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from our successful alumni about their SMCE experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-gray-50 rounded-xl p-6 md:p-8 border border-gray-100 hover:shadow-medium transition-all"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <HiStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 mb-6 leading-relaxed italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="border-t border-gray-200 pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-emerald-dark">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
