import { useState } from 'react'
import faqs from '../data/faqs'

export default function FaqPreview() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <header className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">FAQ</p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Quick answers for busy students (and parents)
          </h2>
        </header>
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <article key={faq.question} className="border border-slate-200 rounded-2xl">
                <button
                  className="w-full flex justify-between items-center px-6 py-4 text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="font-semibold text-slate-900">{faq.question}</span>
                  <span className="text-primary text-xl">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

