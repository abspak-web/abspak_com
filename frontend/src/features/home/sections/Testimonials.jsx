import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import testimonials from '../data/testimonials'

const MotionArticle = motion.article

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="Student stories"
          title="Proof from students who trusted ABS"
          subtitle="Concise quotes now—UK success reels or video embeds can follow."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <MotionArticle
              key={testimonial.name}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm bg-gradient-to-br from-white to-slate-50"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-slate-700 italic">“{testimonial.quote}”</p>
              <div className="mt-4">
                <p className="font-semibold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.detail}</p>
              </div>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

