import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'

export default function ServiceDetailCard({ service, index }) {
  const bgClass = index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
  
  return (
    <motion.section
      className={`py-16 ${bgClass}`}
      variants={fadeInUp(0.1 * index)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="max-w-6xl mx-auto px-4 space-y-12">
        <div className="grid gap-8 lg:grid-cols-2 items-start">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-primary">{service.title}</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">{service.tagline}</h2>
              <p className="text-lg text-slate-600 leading-relaxed">{service.description}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {service.features.map((feature, idx) => (
                <motion.div
                  key={feature.title}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5"
                  variants={fadeInUp(0.05 * (idx + 1))}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/5 to-slate-50 border border-primary/20 rounded-2xl p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.3em] text-primary">Process</p>
              <h3 className="text-xl font-semibold text-slate-900">How it works</h3>
            </div>
            <div className="space-y-4">
              {service.process.map((item, idx) => (
                <motion.div
                  key={item.step}
                  className="flex gap-4"
                  variants={fadeInUp(0.05 * (idx + 1))}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary text-white text-sm font-semibold grid place-items-center">
                      {idx + 1}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{item.step}</p>
                    <p className="text-sm text-slate-600 mt-1">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="/contact"
                className="bg-primary text-white font-semibold px-6 py-3 rounded-xl hover:-translate-y-0.5 transition shadow-lg"
              >
                {service.cta.primary}
              </a>
              <a
                href="#"
                className="border border-primary text-primary font-semibold px-6 py-3 rounded-xl hover:bg-primary/5 transition"
              >
                {service.cta.secondary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

