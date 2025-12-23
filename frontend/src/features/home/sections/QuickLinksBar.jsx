import { motion } from 'framer-motion'
import { fadeIn } from '../../../components/motionConfig'
import quickLinks from '../data/quickLinks'

const MotionAnchor = motion.a

export default function QuickLinksBar() {
  return (
    <section className="relative bg-[#0F2B3D] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.08)_1px,_transparent_1px)] bg-[size:26px_26px] opacity-30" />
      <div className="relative max-w-6xl mx-auto px-4 py-4 flex flex-wrap gap-3 items-center justify-center text-sm font-medium">
        <span className="text-slate-300 uppercase tracking-[0.3em]">Take action</span>
        {quickLinks.map((link, index) => (
          <MotionAnchor
            key={link.label}
            href={link.href}
            className="px-4 py-2 rounded-full border border-white/30 hover:bg-white/10 transition backdrop-blur"
            target={link.label.includes('WhatsApp') ? '_blank' : undefined}
            rel={link.label.includes('WhatsApp') ? 'noreferrer' : undefined}
            variants={fadeIn(0.05 * index)}
            initial="hidden"
            animate="visible"
          >
            {link.label}
          </MotionAnchor>
        ))}
      </div>
    </section>
  )
}

