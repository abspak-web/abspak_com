import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import ieltsTestimonials from '../../../data/ieltsTestimonials'

const MotionArticle = motion.article

export default function IELTSTestimonials() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="IELTS Success"
          title="Celebrating Our Students' Achievements"
          subtitle="Our students consistently achieve their target IELTS scores. Here are some of their success stories."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {ieltsTestimonials.map((testimonial, index) => (
            <MotionArticle
              key={testimonial.id}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm bg-white hover:shadow-lg transition-all duration-300 overflow-hidden group"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Image */}
              <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden bg-slate-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Name and CEFR Level */}
              <div className="mb-4">
                <h3 className="font-semibold text-slate-900 text-lg">{testimonial.name}</h3>
                <p className="text-sm text-slate-500 mt-1">CEFR Level: {testimonial.cefrLevel}</p>
              </div>

              {/* Overall Score - Highlighted */}
              <div className="mb-4 p-3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">
                  Overall Band Score
                </p>
                <p className="text-3xl font-bold text-slate-900">{testimonial.scores.overall}</p>
              </div>

              {/* Individual Scores */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="text-center p-2 bg-slate-50 rounded">
                  <p className="text-xs text-slate-500 mb-1">Listening</p>
                  <p className="font-semibold text-slate-900">{testimonial.scores.listening}</p>
                </div>
                <div className="text-center p-2 bg-slate-50 rounded">
                  <p className="text-xs text-slate-500 mb-1">Reading</p>
                  <p className="font-semibold text-slate-900">{testimonial.scores.reading}</p>
                </div>
                <div className="text-center p-2 bg-slate-50 rounded">
                  <p className="text-xs text-slate-500 mb-1">Writing</p>
                  <p className="font-semibold text-slate-900">{testimonial.scores.writing}</p>
                </div>
                <div className="text-center p-2 bg-slate-50 rounded">
                  <p className="text-xs text-slate-500 mb-1">Speaking</p>
                  <p className="font-semibold text-slate-900">{testimonial.scores.speaking}</p>
                </div>
              </div>

              {/* Message */}
              <p className="text-sm text-slate-600 italic leading-relaxed border-t border-slate-200 pt-4">
                {testimonial.message}
              </p>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}




