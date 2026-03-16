import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import { mission } from '../data/aboutContent'

export default function MissionSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <motion.div
            className="space-y-6"
            variants={fadeInUp()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Our Mission</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">{mission.title}</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{mission.description}</p>
            </div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-primary/5 to-slate-50 border border-primary/20 rounded-2xl p-8 space-y-4"
            variants={fadeInUp(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Our Vision</p>
            <p className="text-lg text-slate-700 leading-relaxed">{mission.vision}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

