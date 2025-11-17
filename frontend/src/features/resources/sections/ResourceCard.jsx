import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'

export default function ResourceCard({ resource, index }) {
  const badgeColors = {
    Essential: 'bg-red-500',
    Popular: 'bg-blue-500',
    Free: 'bg-green-500',
    Hot: 'bg-orange-500',
    'Updated 2025': 'bg-purple-500',
    New: 'bg-primary',
    Updated: 'bg-teal-500',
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
          <div className="flex items-center gap-3">
            <span className="text-3xl">{resource.icon}</span>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-semibold text-slate-900">{resource.title}</h3>
                {resource.badge && (
                  <span className={`${badgeColors[resource.badge] || 'bg-primary'} text-white text-xs px-2 py-0.5 rounded-full`}>
                    {resource.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">{resource.type}</p>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{resource.description}</p>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-xs text-slate-500">{resource.size}</span>
          <a
            href={resource.downloadUrl}
            className="bg-primary text-white font-semibold px-4 py-2 rounded-xl text-sm hover:-translate-y-0.5 transition shadow-lg"
            download
          >
            Download
          </a>
        </div>
      </div>
    </motion.div>
  )
}

