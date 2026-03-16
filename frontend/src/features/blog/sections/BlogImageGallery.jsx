import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'
import transparentImage from '../../../assets/imgs/transparent.png'

export default function BlogImageGallery() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12"
        >
          <SectionHeader
            title="ABS Recent Visit to UK"
            subtitle="Exploring our partner universities and connecting with students across the United Kingdom"
            theme="light"
          />
        </motion.div>
        <motion.div
          className="relative flex justify-center"
          variants={fadeInUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <img
            src={transparentImage}
            alt="ABS Recent Visit to UK"
            className="w-full h-auto max-w-4xl"
          />
        </motion.div>
      </div>
    </section>
  )
}

