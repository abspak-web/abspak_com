import { motion } from 'framer-motion'
import { fadeInUp, viewportSettings } from '../../../components/motionConfig'

export default function UniversityCard({ university, index }) {
  const badgeColors = {
    Popular: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/30',
    'Fast-track': 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg shadow-blue-500/30',
    Scholarships: 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-lg shadow-purple-500/30',
    Value: 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg shadow-orange-500/30',
    Support: 'bg-gradient-to-r from-teal-500 to-cyan-600 text-white shadow-lg shadow-teal-500/30',
    Unique: 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-500/30',
    Elite: 'bg-gradient-to-r from-primary to-primary/90 text-white shadow-lg shadow-primary/30',
    Flexible: 'bg-gradient-to-r from-secondary to-secondary/90 text-white shadow-lg shadow-secondary/30',
  }

  // First 6 items (top 2 rows) should animate immediately, rest use scroll trigger
  const shouldAnimateImmediately = index < 6

  return (
    <motion.div
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition hover:-translate-y-1"
      variants={fadeInUp(0.05 * index)}
      initial="hidden"
      {...(shouldAnimateImmediately
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: viewportSettings }
      )}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h3 className="text-xl font-semibold text-slate-900">{university.name}</h3>
              {university.badge && (
                <span className={`${badgeColors[university.badge] || 'bg-gradient-to-r from-primary to-primary/90 text-white shadow-lg'} text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide`}>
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

