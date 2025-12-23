import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import faqs from '../data/faqs'

const MotionArticle = motion.article
const MotionPanel = motion.div

export default function FaqPreview() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <header className="space-y-3 max-w-3xl text-center mx-auto">
          <p className="text-sm uppercase tracking-[0.35em] font-semibold text-secondary">
            Need Help?
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="leading-relaxed text-slate-500">
            Here, we've compiled some common questions along with their answers that often arise when preparing for education abroad.
          </p>
        </header>
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <MotionArticle
                key={faq.question}
                className="rounded-xl overflow-hidden"
                variants={fadeInUp(0.05 * index)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <button
                  className="w-full flex justify-between items-center px-6 py-4 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors duration-200"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="font-semibold text-left pr-4">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <MotionPanel
                      className="px-6 py-4 bg-slate-100 text-slate-700 text-sm leading-relaxed rounded-b-xl"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      {faq.answer}
                    </MotionPanel>
                  )}
                </AnimatePresence>
              </MotionArticle>
            )
          })}
        </div>
      </div>
    </section>
  )
}

