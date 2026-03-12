import { motion } from 'framer-motion'
import { fadeInUp } from '../components/motionConfig'

export default function ContactCTA() {
  return (
    <section className="py-16 bg-primary text-white">
      <motion.div
        className="max-w-4xl mx-auto px-4 text-center space-y-6"
        variants={fadeInUp()}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <p className="text-sm uppercase tracking-[0.2em] text-sky-200">Contact us</p>
        <h2 className="text-3xl md:text-4xl font-semibold">Ready to start your UK study journey?</h2>
        <p className="text-slate-100 text-lg">
          Connect with ABS Education Consultants today. WhatsApp and email channels are live for quick
          responses.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://wa.me/923199163311"
            target="_blank"
            rel="noreferrer"
            className="bg-white text-primary font-semibold px-6 py-3 rounded-lg shadow-lg"
          >
            Message on WhatsApp
          </a>
          <a
            href="mailto:info.absenglish@gmail.com"
            className="border border-white text-white font-semibold px-6 py-3 rounded-lg"
          >
            Email our team
          </a>
        </div>
      </motion.div>
    </section>
  )
}

