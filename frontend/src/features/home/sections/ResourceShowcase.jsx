import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import resources from '../data/resources'

const MotionArticle = motion.article

export default function ResourceShowcase() {
  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      {/* Background Image from Unsplash - Resources/books */}
      <div className="absolute inset-0 opacity-7">
        <img
          src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1920&q=80"
          alt="Educational resources"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-slate-50/93"></div>
      <div className="relative max-w-6xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="Resources"
          title="Tools counselors can hand to students instantly"
          subtitle="Drop in UK intake PDFs, visa checklists, or quick booking flows."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {resources.map((resource, index) => (
            <MotionArticle
              key={resource.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-slate-900">{resource.title}</h3>
              <p className="text-sm text-slate-500 mt-3">{resource.description}</p>
              <button className="mt-5 text-primary font-semibold text-sm underline underline-offset-4">
                {resource.action}
              </button>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

