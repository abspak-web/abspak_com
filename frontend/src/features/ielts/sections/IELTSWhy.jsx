import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'

export default function IELTSWhy() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionHeader
            eyebrow="Why IELTS"
            title="Why Do You Need IELTS"
            subtitle="Planning to begin your international study journey abroad? Then you might need to undertake your IELTS exam before proceeding with your admission process. With IELTS, you can open doors to diverse academic options in the UK, AUSTRALIA, CANADA, USA and many other regions of the globe. IELTS's simplicity makes it a universal choice for students and people who are required to acquire an IELTS test for their global travel process. Do not worry, we got you with the best possible IELTS course in Pakistan to meet your needs through our IELTS preparation institute."
            alignment="left"
          />
        </motion.div>
      </div>
    </section>
  )
}



