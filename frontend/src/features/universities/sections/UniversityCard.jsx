import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'

export default function UniversityCard({ university, index }) {
  const badgeColors = {
    Popular: 'bg-green-500',
    'Fast-track': 'bg-blue-500',
    Scholarships: 'bg-purple-500',
    Value: 'bg-orange-500',
    Support: 'bg-teal-500',
    Unique: 'bg-pink-500',
    Elite: 'bg-primary',
    Flexible: 'bg-secondary',
  }

  return (
    <motion.div
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition hover:-translate-y-1"
      variants={fadeInUp(0.05 * index)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-semibold text-slate-900">{university.name}</h3>
              {university.badge && (
                <span className={`${badgeColors[university.badge] || 'bg-primary'} text-white text-xs px-2 py-1 rounded-full`}>
                  {university.badge}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500 flex items-center gap-1">
              📍 {university.location}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wide px-2 py-1 rounded bg-slate-100 text-slate-700">
              {university.type}
            </span>
            <span className="text-xs uppercase tracking-wide px-2 py-1 rounded bg-primary/10 text-primary">
              {university.category}
            </span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{university.description}</p>
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Popular Programs</p>
            <div className="flex flex-wrap gap-2">
              {university.popularPrograms.slice(0, 4).map((program) => (
                <span
                  key={program}
                  className="text-xs px-2 py-1 rounded bg-slate-50 text-slate-700"
                >
                  {program}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div>
              <p className="text-slate-500">Intake</p>
              <p className="font-semibold text-slate-900">{university.intake}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-500">Ranking</p>
              <p className="font-semibold text-slate-900">{university.ranking}</p>
            </div>
          </div>
        </div>

        <a
          href="/contact"
          className="block w-full bg-primary text-white font-semibold px-4 py-3 rounded-xl text-center hover:-translate-y-0.5 transition shadow-lg"
        >
          Apply Now
        </a>
      </div>
    </motion.div>
  )
}

