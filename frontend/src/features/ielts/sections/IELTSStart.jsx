import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'

export default function IELTSStart() {
  const timeSlots = [
    '11.00 am to 1.00 pm',
    '2.00 pm to 4.00 pm',
    '5.00 pm to 7.00 pm'
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-8"
        >
          <SectionHeader
            eyebrow="Start Your Journey"
            title="Start Your IELTS Journey With ABS"
            subtitle="Here at ABS, we offer students the best possible IELTS training in 14 different urban locations in Pakistan. As a leading IELTS preparation institute in lahore, We leave no stone unturned to deliver the best IELTS course in Pakistan to students seeking admission to foreign universities for their higher education. ABS is a trusted partner of the British Council and we have been given a Platinum Category title from the British Council in 2020."
            alignment="left"
          />

          <div className="mt-8 space-y-4">
            <p className="text-slate-700 leading-relaxed">
              Providing enough individual support, and in-depth research from trainers makes us proud to be the only training center IELTS preparation institute lahore in Pakistan to provide a recognized and credible IELTS course in Pakistan. like As Lahore, islamabad, karachi, sialkot etc.
            </p>
            <p className="text-slate-700 leading-relaxed">
              ABS makes it easy for you to book your IELTS exam and start preparing you for your exam. Our IELTS trainers are highly experienced in the teaching industry with more than 8 years' experience each. We offer an online IELTS course in Pakistan to students who live in remote areas and can not travel to our training centers.
            </p>
          </div>

          <div className="mt-10 bg-primary/5 rounded-xl p-8 border border-primary/20">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              To make it feasible for our students, we offer three different time slots as below:
            </h3>
            <ul className="space-y-3">
              {timeSlots.map((slot, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center text-slate-700"
                >
                  <span className="w-2 h-2 bg-secondary rounded-full mr-3"></span>
                  {slot}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

