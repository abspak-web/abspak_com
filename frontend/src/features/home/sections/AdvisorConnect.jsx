import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'

const MotionAnchor = motion.a

const channels = [
  {
    label: 'WhatsApp Hotline',
    value: '+92 300 1234567',
    href: 'https://wa.me/923001234567',
    note: 'Active 9 AM – 9 PM PKT',
  },
  {
    label: 'Email Desk',
    value: 'hello@abseducation.com',
    href: 'mailto:hello@abseducation.com',
    note: 'Same-day responses',
  },
  {
    label: 'Calendar Booking',
    value: '15-min discovery call',
    href: '/contact',
    note: 'Pick a slot that suits you',
  },
]

export default function AdvisorConnect() {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-900 via-primary to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        <motion.header
          className="space-y-3 text-center"
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-sky-200">Talk to advisors</p>
          <h2 className="text-3xl font-semibold">Multiple touchpoints into the UK desk</h2>
        </motion.header>
        <div className="grid gap-6 md:grid-cols-3">
          {channels.map((channel, index) => (
            <MotionAnchor
              key={channel.label}
              href={channel.href}
              className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur hover:bg-white/20 transition"
              target={channel.label === 'WhatsApp Hotline' ? '_blank' : undefined}
              rel={channel.label === 'WhatsApp Hotline' ? 'noreferrer' : undefined}
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-sky-200">{channel.label}</p>
              <p className="text-lg font-semibold text-white mt-2">{channel.value}</p>
              <p className="text-slate-200 text-sm mt-1">{channel.note}</p>
            </MotionAnchor>
          ))}
        </div>
      </div>
    </section>
  )
}

