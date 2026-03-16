import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import successMetrics from '../data/stats'
import ceoImage from '../../../assets/imgs/landscapes/sir-zafar-ceo-with-high-class-people-landscape.png'

const MotionArticle = motion.article

export default function SuccessMetrics() {
  return (
    <section className="py-16 bg-primary text-white relative overflow-hidden">
      {/* Background Image - More Prominent */}
      <div className="absolute inset-0 opacity-50">
        <img
          src={ceoImage}
          alt="CEO with high class people"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center top' }}
        />
      </div>
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_rgba(255,255,255,0.4)_1px,_transparent_1px)] bg-[size:28px_28px]" />
      <div className="absolute inset-0 bg-primary/40"></div>
      <div className="relative max-w-7xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="Impact in numbers"
          title="Measurable outcomes for ABS students"
          subtitle="Hard data from our UK practice—visa, scholarship, and counselor intensity."
          theme="dark"
          alignment="left"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {successMetrics.map((metric, index) => (
            <MotionArticle
              key={metric.label}
              className="bg-white/10 border border-white/20 rounded-2xl p-6 space-y-3 backdrop-blur"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
            >
              <p className="text-4xl font-semibold">{metric.value}</p>
              <p className="uppercase text-xs tracking-[0.3em] text-sky-200">{metric.label}</p>
              <p className="text-sm text-slate-100">{metric.detail}</p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

