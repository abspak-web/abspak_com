import { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    intake: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: Integrate with email service (EmailJS, Formspree, etc.)
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="form" className="py-16 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        <motion.div
          className="text-center space-y-3"
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Send us a message</p>
          <h2 className="text-3xl font-semibold text-slate-900">Book your free discovery call</h2>
          <p className="text-slate-500">
            Fill out the form below and we'll get back to you within 24 hours to schedule your consultation.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-6"
          variants={fadeInUp(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="+92 300 1234567"
              />
            </div>
            <div>
              <label htmlFor="intake" className="block text-sm font-semibold text-slate-900 mb-2">
                Target Intake
              </label>
              <select
                id="intake"
                name="intake"
                value={formData.intake}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select intake</option>
                <option value="autumn-2025">Autumn 2025</option>
                <option value="spring-2026">Spring 2026</option>
                <option value="autumn-2026">Autumn 2026</option>
                <option value="not-sure">Not sure yet</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-slate-900 mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Tell us about your UK study goals, questions, or what you'd like help with..."
            />
          </div>

          {submitted && (
            <motion.div
              className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl text-sm"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Thank you! We'll get back to you within 24 hours.
            </motion.div>
          )}

          <button
            type="submit"
            className="w-full bg-primary text-white font-semibold px-6 py-4 rounded-xl hover:-translate-y-0.5 transition shadow-lg"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  )
}

