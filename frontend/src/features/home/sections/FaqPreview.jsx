import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import faqs from '../data/faqs'

const MotionArticle = motion.article
const MotionPanel = motion.div

export default function FaqPreview() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <SectionHeader
          eyebrow="FAQ"
          title="Quick answers for busy students (and parents)"
          subtitle="All UK-specific so everyone stays aligned."
        />
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <MotionArticle
                key={faq.question}
                className="border border-slate-200 rounded-2xl"
                variants={fadeInUp(0.05 * index)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <button
                  className="w-full flex justify-between items-center px-6 py-4 text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="font-semibold text-slate-900">{faq.question}</span>
                  <span className="text-primary text-xl">{isOpen ? '−' : '+'}</span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <MotionPanel
                      className="px-6 pb-6 text-slate-600 text-sm leading-relaxed"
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

