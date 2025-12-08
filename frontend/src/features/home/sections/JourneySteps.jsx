import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import journeySteps from '../data/steps'
import studyInLondon from '../../../assets/imgs/landscapes/study in london uk.jpg'

const MotionArticle = motion.article

export default function JourneySteps() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      {/* Background Image - Student journey */}
      <div className="absolute inset-0 opacity-20">
        <img
          src={studyInLondon}
          alt="Student journey"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/80 to-white/85"></div>
      <div className="relative max-w-6xl mx-auto px-4 space-y-10 z-10">
        <SectionHeader
          eyebrow="Student journey"
          title="Every phase mapped with clarity and accountability"
          subtitle="Students see every compliance checkpoint ahead of time—from UCAS steps to PSW prep."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {journeySteps.map((step, index) => (
            <MotionArticle
              key={step.title}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm relative bg-gradient-to-br from-white to-slate-50"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <span className="absolute -top-4 -left-4 bg-primary text-white text-sm font-semibold w-10 h-10 rounded-full grid place-items-center shadow-lg">
                {index + 1}
              </span>
              <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="text-slate-500 text-sm mt-2">{step.description}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

