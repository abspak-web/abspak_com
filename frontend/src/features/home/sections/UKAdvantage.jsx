import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import studyInLondon from '../../../assets/imgs/landscapes/study in london uk.jpg'

const MotionArticle = motion.article

const advantages = [
  {
    title: 'CAS Tracker',
    description: 'Live dashboards for CAS issuance, document approvals, and university chasers.',
  },
  {
    title: 'Visa Lab',
    description: 'Mock credibility interviews + document war rooms led by ex-university staff.',
  },
  {
    title: 'City Pods',
    description: 'Dedicated specialists for London, Birmingham, Manchester, Glasgow, and more.',
  },
]

export default function UKAdvantage() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Image Side - More Prominent */}
          <motion.div
            className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            variants={fadeInUp()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <img
              src={studyInLondon}
              alt="Study in London UK"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
          </motion.div>

          {/* Content Side */}
          <div className="space-y-10">
            <SectionHeader
              eyebrow="UK Advantage"
              title="ABS lives inside the UK admissions machine"
              subtitle="No generic playbooks—every ritual we run is tuned to Tier 4 requirements."
              alignment="left"
            />
            <div className="grid gap-6 md:grid-cols-1">
              {advantages.map((advantage, index) => (
                <MotionArticle
                  key={advantage.title}
                  className="border border-slate-200 rounded-2xl p-6 shadow-sm bg-gradient-to-br from-white to-slate-50"
                  variants={fadeInUp(0.1 * index)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <p className="text-xs uppercase tracking-[0.4em] text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-xl font-semibold text-slate-900 mt-3">{advantage.title}</h3>
                  <p className="text-sm text-slate-500 mt-3 leading-relaxed">{advantage.description}</p>
                </MotionArticle>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

