import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'

const markers = [
  {
    title: '98% visa approval rate',
    description: 'Students we guide through the UK visa process successfully receive their Tier 4 visas.',
  },
  {
    title: '450+ students placed',
    description: 'Successfully guided students to UK universities across all tiers and programs.',
  },
  {
    title: '24-hour response time',
    description: 'We guarantee a response to all inquiries within 24 hours, often much faster.',
  },
  {
    title: 'Free initial consultation',
    description: 'No obligation discovery call to discuss your UK study goals and how we can help.',
  },
]

export default function TrustMarkers() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <motion.div
          className="text-center space-y-3"
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Why choose ABS</p>
          <h2 className="text-3xl font-semibold text-slate-900">Proven track record</h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {markers.map((marker, index) => (
            <motion.div
              key={marker.title}
              className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center"
              variants={fadeInUp(0.05 * (index + 1))}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3 className="font-semibold text-slate-900 mb-2">{marker.title}</h3>
              <p className="text-sm text-slate-600">{marker.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

