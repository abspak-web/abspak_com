import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import ukUniversities from '../../../data/universities'

const MotionDiv = motion.div

const clusters = [
  { label: 'Russell Group & Tier 1', status: 'Priority', detail: 'Birmingham, Glasgow, Newcastle, more' },
  { label: 'Modern & Applied', status: 'Rolling', detail: 'Sunderland, Wolverhampton, Northampton' },
  { label: 'Pathway & Pre-masters', status: 'Fast-track', detail: 'QA, GUS, and on-campus college partners' },
]

export default function PartnerNetwork() {
  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      {/* Background Image from Unsplash - University campus */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&q=80"
          alt="University campus"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-slate-50/90"></div>
      <div className="relative max-w-6xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="Partner network"
          title="Preferred pathways to leading UK universities"
          subtitle="Rooted in the UK: from Russell Group giants to modern city campuses and pathway colleges."
        />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {ukUniversities.map((university, index) => (
            <MotionDiv
              key={university}
              className="bg-white border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium text-slate-700 shadow-sm hover:border-primary/40 transition"
              variants={fadeInUp(0.05 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {university}
            </MotionDiv>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {clusters.map((cluster, index) => (
            <MotionDiv
              key={cluster.label}
              className="border border-dashed border-primary/40 rounded-2xl px-5 py-4 bg-white text-sm"
              variants={fadeInUp(0.1 * (index + 1))}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-primary">{cluster.status}</p>
              <p className="text-lg font-semibold text-slate-900">{cluster.label}</p>
              <p className="text-slate-500 text-sm">{cluster.detail}</p>
            </MotionDiv>
          ))}
        </div>
      </div>
    </section>
  )
}

