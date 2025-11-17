import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import { values } from '../data/aboutContent'

export default function ValuesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <motion.div
          className="text-center space-y-3"
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Our Values</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">
            The principles that guide everything we do
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="bg-gradient-to-br from-primary/5 to-slate-50 border border-primary/20 rounded-2xl p-6 text-center"
              variants={fadeInUp(0.05 * (index + 1))}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

