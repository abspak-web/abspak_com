import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import timeline from '../data/timeline'

const MotionArticle = motion.article

export default function TimelineRoadmap() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Background Image from Unsplash - Planning/timeline */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80"
          alt="Planning and timeline"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative max-w-6xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="Roadmap"
          title="Month-by-month plan for UK intakes"
          subtitle="Perfect for counselors explaining UCAS, CAS, and visa milestones—or students planning ahead."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {timeline.map((entry, index) => (
            <MotionArticle
              key={entry.phase}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm bg-gradient-to-br from-white to-slate-50"
              variants={fadeInUp(0.08 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-primary">{entry.phase}</p>
              <h3 className="text-lg font-semibold text-slate-900 mt-2">{entry.title}</h3>
              <p className="text-sm text-slate-500 mt-3">{entry.detail}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

