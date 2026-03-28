import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import { whyABS } from '../data/aboutContent'
import { AcademicCapIcon, UserIcon, MagnifyingGlassIcon, UserGroupIcon, CheckBadgeIcon, BuildingLibraryIcon } from '@heroicons/react/24/outline'

const iconMap = {
  '🎓': <AcademicCapIcon className="w-12 h-12 text-primary" />,
  '👤': <UserIcon className="w-12 h-12 text-primary" />,
  '🔍': <MagnifyingGlassIcon className="w-12 h-12 text-primary" />,
  '🤝': <UserGroupIcon className="w-12 h-12 text-primary" />,
  '✅': <CheckBadgeIcon className="w-12 h-12 text-primary" />,
  '🏛️': <BuildingLibraryIcon className="w-12 h-12 text-primary" />
}

export default function WhyABSSection() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <motion.div
          className="text-center space-y-3"
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Why Choose ABS</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">
            What sets us apart in UK education consulting
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            We combine deep UK expertise with personalized service, transparent processes, and proven results.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyABS.map((item, index) => (
            <motion.div
              key={item.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition hover:-translate-y-1"
              variants={fadeInUp(0.05 * (index + 1))}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="mb-4">{iconMap[item.icon] || <span className="text-4xl">{item.icon}</span>}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

