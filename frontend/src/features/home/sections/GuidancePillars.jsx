import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp, viewportSettings } from '../../../components/motionConfig'
import pillars from '../data/pillars'

const MotionArticle = motion.article

export default function GuidancePillars() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="Consultant edge"
          title="What ABS counselors obsess over"
          subtitle="UK admissions is granular—so we focus on depth: compliance, data, and relentless follow-ups."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <MotionArticle
              key={pillar.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md hover:-translate-y-1 hover:shadow-xl transition"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
            >
              <h3 className="text-lg font-semibold text-slate-900">{pillar.title}</h3>
              <p className="text-sm text-slate-500 mt-3 leading-relaxed">{pillar.description}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

