import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'

export default function IELTSHero() {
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
            eyebrow="IELTS Preparation"
            title="IELTS Preparation Course in All Over Pakistan"
            subtitle="IELTS is a world-leading English language test that is being accepted in almost every part of the world. There are mainly two categories of IELTS (Academic & General). It is developed and being run by the British Council body. It's been over 30 years since IELTS has been making its mark for English-language testing in 140 countries worldwide."
            theme="dark"
          />
        </motion.div>
      </div>
    </section>
  )
}

