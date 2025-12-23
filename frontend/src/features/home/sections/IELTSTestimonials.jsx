
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import ieltsTestimonials from '../../../data/ieltsTestimonials'
import { ChevronRightIcon } from '@heroicons/react/24/outline'

const MotionArticle = motion.article

export default function IELTSTestimonials() {
  // Number of items to show at once
  const VISIBLE_COUNT = 4
  // State to track the starting index of the visible window
  const [startIndex, setStartIndex] = useState(0)

  const nextTestimonial = () => {
    setStartIndex((prev) => (prev + 1) % ieltsTestimonials.length)
  }

  // Calculate the currently visible items based on circular indexing
  const visibleTestimonials = []
  for (let i = 0; i < VISIBLE_COUNT; i++) {
    const index = (startIndex + i) % ieltsTestimonials.length
    visibleTestimonials.push({
      ...ieltsTestimonials[index],
      // Add a unique key based on position in the view to help AnimatePresence
      // but we actually want the key to be stable for the item content so React knows it's the same item moving
      // However, for the "slide" effect where one leaves and one enters, keys are tricky.
      // If we want the list to just shift, we should key by data ID.
      // But passing new props (position) might re-render.
      // Let's settle on using the stable ID.
      uniqueKey: ieltsTestimonials[index].id
    })
  }

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        <div className="flex justify-between items-end">
          <SectionHeader
            eyebrow="IELTS Success"
            title="Celebrating Our Students' Achievements"
            subtitle="Our students consistently achieve their target IELTS scores. Here are some of their success stories."
          />
          {/* Next Button */}
          <button
            onClick={nextTestimonial}
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md hover:bg-slate-50 transition-all text-slate-600 mb-8"
            aria-label="Next testimonials"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <motion.div
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
            layout
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleTestimonials.map((testimonial) => (
                <MotionArticle
                  key={testimonial.uniqueKey}
                  layout
                  initial={{ opacity: 0, x: 100, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -100, scale: 0.9, transition: { duration: 0.3 } }}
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
                  <p className="text-sm text-slate-600 italic leading-relaxed border-t border-slate-200 pt-4 mt-auto">
                    {testimonial.message}
                  </p>
                </MotionArticle>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Mobile Navigation - Show centered button on mobile if needed or rely on swipe (not implemented yet) */}
          <div className="md:hidden flex justify-center mt-8">
            <button
              onClick={nextTestimonial}
              className="flex items-center space-x-2 px-6 py-3 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md text-slate-600 font-medium"
            >
              <span>Next Story</span>
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}





