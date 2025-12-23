import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp, viewportSettings } from '../../../components/motionConfig'
import services from '../../../data/services'
import studyInLondon from '../../../assets/imgs/landscapes/study in london uk.jpg'
import {
  AcademicCapIcon,
  DocumentCheckIcon,
  BriefcaseIcon,
} from '@heroicons/react/24/solid'

const MotionArticle = motion.article

const serviceIcons = [
  {
    Icon: AcademicCapIcon,
    gradient: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
  },
  {
    Icon: DocumentCheckIcon,
    gradient: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50',
  },
  {
    Icon: BriefcaseIcon,
    gradient: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
  },
]

export default function ServicesStrip() {
  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      {/* Background Image - Education services */}
      <div className="absolute inset-0 opacity-40">
        <img
          src={studyInLondon}
          alt="Education services"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/60 via-slate-50/55 to-slate-50/60"></div>
      <div className="relative max-w-6xl mx-auto px-4 space-y-10 z-10">
        <SectionHeader
          eyebrow="Our services"
          title="Built for every milestone in your study abroad plan"
          subtitle="Counseling that stretches from discovery calls all the way to post-arrival career guidance."
          className="relative z-10"
        />
        <div className="grid gap-6 md:grid-cols-3 relative z-10">
          {services.map((service, index) => {
            const { Icon, gradient, bgColor } = serviceIcons[index]
            return (
              <MotionArticle
                key={service.title}
                className="bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-lg hover:-translate-y-1 hover:shadow-xl transition duration-300"
                variants={fadeInUp(0.1 * index)}
                initial="hidden"
                whileInView="visible"
                viewport={viewportSettings}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-900 mt-2">{service.title}</h3>
                    <p className="text-slate-700 text-sm mt-3 leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>
                </div>
              </MotionArticle>
            )
          })}
        </div>
      </div>
    </section>
  )
}

