import { motion } from 'framer-motion'
import { fadeInUp, viewportSettings } from '../../../components/motionConfig'
import { Link } from 'react-router-dom'
import transparentImage from '../../../assets/imgs/transparent.png'

export default function ImageCollage() {
  return (
    <section className="py-16 bg-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          {/* Left Section - Text Content */}
          <motion.div
            variants={fadeInUp()}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              Your Global Education Partner
            </h2>
            <div className="space-y-4">
              <p className="text-lg font-semibold text-primary">
                ABS Education Consultants
              </p>
              <p className="text-gray-600 leading-relaxed">
                Start your international education journey with ABS Education Consultants, 
                as Pakistan's leading Overseas Education Network and best study abroad 
                consultants in Pakistan. We guide you every step of the way to your dream 
                of studying abroad. Let ABS make your global education aspirations a reality.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-block bg-primary hover:bg-primaryDark text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              About Us
            </Link>
          </motion.div>

          {/* Right Section - Transparent PNG Image */}
          <motion.div
            variants={fadeInUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportSettings}
            className="relative"
          >
            <img
              src={transparentImage}
              alt="ABS Education Consultants"
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
