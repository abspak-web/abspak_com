import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'

const universities = [
  'Ulster University',
  'University of Northampton',
  'University of the West of Scotland',
  'University of Wolverhampton',
  'University College Birmingham',
  'Northumbria University',
  'University of Law',
  'Arden University',
  'De Montfort University',
  'University of Stirling',
  'University of Portsmouth',
  'Canterbury Christ Church University',
]

export default function UniversitiesList() {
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
            eyebrow="Partner Universities"
            title="Our Trusted University Partners"
            subtitle="We work with leading UK universities to help you achieve your academic goals."
            alignment="center"
            theme="light"
            className="mb-12"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {universities.map((university, index) => (
            <motion.div
              key={university}
              variants={fadeInUp(0.05 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-primary/30 group"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary group-hover:bg-secondary transition-colors duration-300" />
                <h3 className="text-lg font-semibold text-slate-800 group-hover:text-primary transition-colors duration-300">
                  {university}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}



