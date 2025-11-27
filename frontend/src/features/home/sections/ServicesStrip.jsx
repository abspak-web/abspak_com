import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp, viewportSettings } from '../../../components/motionConfig'
import services from '../../../data/services'

const MotionArticle = motion.article

export default function ServicesStrip() {
  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      {/* Background Image from Unsplash - Education services */}
      <div className="absolute inset-0 opacity-8">
        <img
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920&q=80"
          alt="Education services"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-slate-50/92"></div>
      <div className="relative max-w-6xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="Our services"
          title="Built for every milestone in your study abroad plan"
          subtitle="Counseling that stretches from discovery calls all the way to post-arrival career guidance."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <MotionArticle
              key={service.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition duration-300"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-semibold text-slate-900 mt-2">{service.title}</h3>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                {service.description}
              </p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

