import { motion } from 'framer-motion'
import { HiMailOpen, HiPhone, HiLocationMarker } from 'react-icons/hi'
import {
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa'

const Contact = () => {
  const contactInfo = [
    {
      icon: HiLocationMarker,
      label: 'Address',
      value: 'Tumkur Road, Bangalore, Karnataka 562103',
    },
    {
      icon: HiPhone,
      label: 'Phone',
      value: '+91-XXXXXXXXXX',
    },
    {
      icon: HiMailOpen,
      label: 'Email',
      value: 'info@smce.ac.in',
    },
  ]

  const socialLinks = [
    { icon: FaInstagram, url: '#', label: 'Instagram' },
    { icon: FaLinkedin, url: '#', label: 'LinkedIn' },
    { icon: FaTwitter, url: '#', label: 'Twitter' },
    { icon: FaYoutube, url: '#', label: 'YouTube' },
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get in touch with us for inquiries and further information
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={index}
                  whileHover={{ x: 8 }}
                  className="flex gap-4 items-start"
                >
                  <Icon className="w-6 h-6 text-emerald-dark flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{info.label}</p>
                    <p className="text-gray-600 text-sm">{info.value}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Contact Form (Placeholder) */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-dark transition-colors"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-dark transition-colors"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-emerald-dark transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full bg-emerald-dark text-white py-3 rounded-lg font-semibold hover:shadow-medium transition-all duration-300"
            >
              Send Message
            </button>
          </motion.form>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border-t border-gray-200 pt-8 flex justify-center gap-6"
        >
          {socialLinks.map((link, index) => {
            const Icon = link.icon
            return (
              <motion.a
                key={index}
                href={link.url}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-emerald-lightest rounded-full flex items-center justify-center text-emerald-dark hover:bg-emerald-dark hover:text-white transition-all duration-300"
                aria-label={link.label}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
