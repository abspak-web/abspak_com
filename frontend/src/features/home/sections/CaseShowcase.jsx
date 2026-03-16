import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import caseStudies from '../data/caseStudies'

const MotionArticle = motion.article

export default function CaseShowcase() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="Case studies"
          title="Real student stories consultants can reference"
          subtitle="Use these narratives to show parents and students what UK wins actually look like."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((story, index) => (
            <MotionArticle
              key={story.student}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm bg-gradient-to-br from-white to-slate-50"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-primary">{story.program}</p>
              <h3 className="text-lg font-semibold text-slate-900 mt-3">{story.student}</h3>
              <p className="text-sm text-slate-500 mt-3 leading-relaxed">{story.summary}</p>
              <p className="text-sm font-semibold text-primary mt-4">{story.result}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

