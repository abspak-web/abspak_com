import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-slate-900 text-white py-20">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,_#3AB9CE_1px,_transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute -top-20 right-20 h-80 w-80 bg-sky-300/30 blur-[180px]" />
      
      <div className="relative max-w-6xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          animate="visible"
        >
          <SectionHeader
            eyebrow="About ABS"
            title="The UK study-abroad partner that obsesses over every detail"
            subtitle="We're not just consultants—we're your dedicated guides through every step of your UK education journey, from initial counseling to post-arrival support."
            theme="dark"
          />
        </motion.div>
      </div>
    </section>
  )
}

