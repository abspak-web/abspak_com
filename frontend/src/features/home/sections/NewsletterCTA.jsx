import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'

export default function NewsletterCTA() {
  return (
    <section className="py-16 bg-slate-50">
      <motion.div
        className="max-w-4xl mx-auto px-4 text-center space-y-6"
        variants={fadeInUp()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <p className="text-sm uppercase tracking-[0.3em] text-primary">Stay updated</p>
        <h2 className="text-3xl font-semibold text-slate-900">
          Monthly insights on UK admissions and visa changes
        </h2>
        <p className="text-slate-500">
          Counselors can use this as a lead magnet or simply keep parents informed. No spam—just
          curated updates.
        </p>
        <form className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-lg border border-slate-300 flex-1 min-w-[250px]"
          />
          <button
            type="button"
            className="px-6 py-3 bg-primary text-white font-semibold rounded-lg shadow-lg"
          >
            Subscribe
          </button>
        </form>
      </motion.div>
    </section>
  )
}

