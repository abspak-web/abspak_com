import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp, viewportSettings } from '../../../components/motionConfig'
import highlights from '../data/highlights'

const MotionDiv = motion.div

export default function Highlights() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="ABS pillars"
          title="Smart, compassionate guidance"
          subtitle="Grounded in deep UK experience—from offers to PSW careers."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item, index) => (
            <MotionDiv
              key={item.title}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition bg-gradient-to-br from-white to-slate-50"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-primary">{item.stat}</p>
              <h3 className="text-xl font-semibold text-slate-900 mt-3">{item.title}</h3>
              <p className="text-slate-500 text-sm mt-3 leading-relaxed">{item.description}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  )
}

