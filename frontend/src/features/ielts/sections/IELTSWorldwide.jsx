import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'

export default function IELTSWorldwide() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionHeader
            eyebrow="Global Recognition"
            title="IELTS is Becoming Acceptable Worldwide"
            subtitle="IELTS test is an application to migration, study, and work permit. Its enrollment has risen in past years making it a top choice for international students and partner universities. Over 10,000 organizations recognize IELTS results which include governments, associations, employers, and education bodies. Its content is being developed by expert team members and to make it fair and unbiased it undergoes extensive research. Regardless of any candidate's nationality, gender, and lifestyle, this makes it a fair chance for them to undertake the IELTS test"
            alignment="left"
          />
        </motion.div>
      </div>
    </section>
  )
}



