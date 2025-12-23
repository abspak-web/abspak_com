import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'

export default function IELTSMock() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionHeader
            eyebrow="Free Mock Test"
            title="FREE IELTS Mock test"
            subtitle="Not sure about what IELTS is all about? Do not worry, we got it! You can familiarize yourself with our FREE IELTS mock test service available at all our locations and education seminars held at different locations throughout the year. As a well-reputed IELTS preparation institute in lahore, we ensure that you can get your hands on every module of IELTS and get an insight into what it is all about."
            alignment="left"
          />

          <div className="mt-8 space-y-4">
            <p className="text-slate-700 leading-relaxed">
              These demo practice tests will enable you to develop your test-performing techniques which will aid you in competing better in the actual exam. We provide individual support to every candidate who is enrolled and for that, we have a limited class enrollment in each slot.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}



