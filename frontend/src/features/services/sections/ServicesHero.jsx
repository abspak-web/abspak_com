import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'

export default function ServicesHero() {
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
            eyebrow="Our Services"
            title="End-to-end UK study support, from counseling to career"
            subtitle="Three core services designed to cover every milestone in your UK study journey—with dedicated advisors who obsess over the details."
            theme="dark"
          />
        </motion.div>
      </div>
    </section>
  )
}
