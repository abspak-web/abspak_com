import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import mediaMentions from '../data/media'

const MotionArticle = motion.article

export default function MediaSpotlight() {
  return (
    <section className="py-16 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <SectionHeader
          eyebrow="Seen in"
          title="ABS in the spotlight"
          subtitle="Media and partner shoutouts covering our UK admissions playbook."
          theme="dark"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {mediaMentions.map((mention, index) => (
            <MotionArticle
              key={mention.outlet}
              className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur hover:bg-white/20 transition"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-sky-200">{mention.outlet}</p>
              <p className="text-lg font-semibold mt-3">{mention.summary}</p>
              <button className="mt-4 text-sm text-white underline underline-offset-4">
                {mention.linkText}
              </button>
            </MotionArticle>
          ))}
        </div>
      </div>
    </section>
  )
}

