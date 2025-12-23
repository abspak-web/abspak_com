
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import ieltsTestimonials from '../../../data/ieltsTestimonials'
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/outline'

const MotionArticle = motion.article

export default function IELTSTestimonials() {
  // Number of items to show at once
  const VISIBLE_COUNT = 4
  // State to track the starting index of the visible window
  const [startIndex, setStartIndex] = useState(0)

  const nextTestimonial = () => {
    setStartIndex((prev) => (prev + 1) % ieltsTestimonials.length)
  }

  const prevTestimonial = () => {
    setStartIndex((prev) => (prev - 1 + ieltsTestimonials.length) % ieltsTestimonials.length)
  }

  // Calculate the currently visible items based on circular indexing
  const visibleTestimonials = []
  for (let i = 0; i < VISIBLE_COUNT; i++) {
    const index = (startIndex + i) % ieltsTestimonials.length
    visibleTestimonials.push({
      ...ieltsTestimonials[index],
      uniqueKey: ieltsTestimonials[index].id
    })
  }

  return (
    <section className="py-16 bg-gradient-to-b from-[#F0F9FF] to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <SectionHeader
          eyebrow="IELTS Success"
          title="Celebrating Our Students' Achievements"
          subtitle="Our students consistently achieve their target IELTS scores. Here are some of their success stories."
        />

        {/* Carousel Container with Flanking Buttons */}
        <div className="relative">
          <div className="flex items-center gap-4">
            {/* Left Button (Desktop) */}
            <button
              onClick={prevTestimonial}
              className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md hover:bg-slate-50 transition-all text-slate-600 flex-shrink-0 z-10"
              aria-label="Previous testimonials"
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>

            {/* Testimonials Grid */}
            <div className="flex-1 overflow-hidden">
              <motion.div
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
                layout
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {visibleTestimonials.map((testimonial) => (
                    <MotionArticle
                      key={testimonial.uniqueKey}
                      layout
                      initial={{ opacity: 0, x: 50, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -50, scale: 0.95, transition: { duration: 0.2 } }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      className="border border-slate-200 rounded-2xl p-6 shadow-sm bg-white hover:shadow-lg transition-shadow duration-300 overflow-hidden group h-full flex flex-col"
                    >
                      {/* Image */}
                      <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      {/* Name and CEFR Level */}
                      <div className="mb-4">
                        <h3 className="font-semibold text-[#0F2B3D] text-lg">{testimonial.name}</h3>
                        <p className="text-sm text-slate-500 mt-1">CEFR Level: {testimonial.cefrLevel}</p>
                      </div>

                      {/* Overall Score - Highlighted */}
                      <div className="mb-4 p-3 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                        <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">
                          Overall Band Score
                        </p>
                        <p className="text-3xl font-bold text-[#0F2B3D]">{testimonial.scores.overall}</p>
                      </div>

                      {/* Individual Scores */}
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="text-center p-2 bg-slate-50 rounded">
                          <p className="text-xs text-slate-500 mb-1">Listening</p>
                          <p className="font-semibold text-[#0F2B3D]">{testimonial.scores.listening}</p>
                        </div>
                        <div className="text-center p-2 bg-slate-50 rounded">
                          <p className="text-xs text-slate-500 mb-1">Reading</p>
                          <p className="font-semibold text-[#0F2B3D]">{testimonial.scores.reading}</p>
                        </div>
                        <div className="text-center p-2 bg-slate-50 rounded">
                          <p className="text-xs text-slate-500 mb-1">Writing</p>
                          <p className="font-semibold text-[#0F2B3D]">{testimonial.scores.writing}</p>
                        </div>
                        <div className="text-center p-2 bg-slate-50 rounded">
                          <p className="text-xs text-slate-500 mb-1">Speaking</p>
                          <p className="font-semibold text-[#0F2B3D]">{testimonial.scores.speaking}</p>
                        </div>
                      </div>

                      {/* Message */}
                      <p className="text-sm text-slate-600 italic leading-relaxed border-t border-slate-200 pt-4 mt-auto">
                        {testimonial.message}
                      </p>
                    </MotionArticle>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Right Button (Desktop) */}
            <button
              onClick={nextTestimonial}
              className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md hover:bg-slate-50 transition-all text-slate-600 flex-shrink-0 z-10"
              aria-label="Next testimonials"
            >
              <ChevronRightIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex justify-center mt-8 gap-4">
            <button
              onClick={prevTestimonial}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md text-slate-600"
              aria-label="Previous"
            >
              <ChevronLeftIcon className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md text-slate-600"
              aria-label="Next"
            >
              <ChevronRightIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}





