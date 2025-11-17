import { motion } from 'framer-motion'
import { fadeInUp, scaleIn } from '../../../components/motionConfig'
import { achievements } from '../data/aboutContent'

export default function AchievementsSection() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <motion.div
          className="text-center space-y-3"
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-sky-200">Our Achievements</p>
          <h2 className="text-3xl md:text-4xl font-semibold">Numbers that speak to our impact</h2>
          <p className="text-slate-100 max-w-2xl mx-auto">
            Real results from years of dedicated service to students pursuing UK education.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.label}
              className="bg-white/10 border border-white/20 rounded-2xl p-6 text-center backdrop-blur"
              variants={scaleIn(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <p className="text-4xl font-semibold mb-2">{achievement.value}</p>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-200 mb-2">{achievement.label}</p>
              <p className="text-xs text-slate-100">{achievement.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

