import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import { contactChannels, officeHours } from '../data/contactChannels'

export default function ContactChannels() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-12">
        <motion.div
          className="text-center space-y-3"
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Choose your channel</p>
          <h2 className="text-3xl font-semibold text-slate-900">Multiple ways to reach us</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Pick the method that works best for you—WhatsApp for instant answers, email for detailed queries, or book a call for personalized guidance.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactChannels.map((channel, index) => (
            <motion.a
              key={channel.label}
              href={channel.href}
              className={`relative bg-gradient-to-br ${channel.color} text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition hover:-translate-y-1`}
              variants={fadeInUp(0.1 * (index + 1))}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              target={channel.label === 'WhatsApp Hotline' ? '_blank' : undefined}
              rel={channel.label === 'WhatsApp Hotline' ? 'noreferrer' : undefined}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{channel.icon}</span>
                  <span className="text-xs uppercase tracking-wide px-3 py-1 rounded-full bg-white/20 backdrop-blur">
                    {channel.badge}
                  </span>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-white/80 mb-2">{channel.label}</p>
                  <p className="text-xl font-semibold mb-2">{channel.value}</p>
                  <p className="text-sm text-white/90 leading-relaxed">{channel.description}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center"
          variants={fadeInUp(0.3)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm font-semibold text-slate-900 mb-2">Office Hours</p>
          <p className="text-slate-600 text-sm">{officeHours.weekdays}</p>
          <p className="text-slate-600 text-sm">{officeHours.weekends}</p>
          <p className="text-slate-500 text-xs mt-2">{officeHours.timezone}</p>
        </motion.div>
      </div>
    </section>
  )
}

