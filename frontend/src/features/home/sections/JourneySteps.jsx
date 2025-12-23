import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import journeySteps from '../data/steps'
import {
  InformationCircleIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline'

const MotionDiv = motion.div

const icons = [
  InformationCircleIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  CheckCircleIcon,
]

export default function JourneySteps() {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 space-y-12 z-10">
        <SectionHeader
          eyebrow="Student journey"
          title="Every phase mapped with clarity and accountability"
          subtitle="Students see every compliance checkpoint ahead of time—from UCAS steps to PSW prep."
        />
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2 lg:gap-4">
          {journeySteps.map((step, index) => {
            const Icon = icons[index]
            const isEven = (index + 1) % 2 === 0
            const isLast = index === journeySteps.length - 1
            
            return (
              <div key={step.title} className="flex items-center flex-1 max-w-[280px]">
                <MotionDiv
                  className="flex flex-col items-center w-full relative"
                  variants={fadeInUp(0.1 * index)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  {/* Icon above card (for odd steps) */}
                  {!isEven && (
                    <div className="mb-4">
                      <div className="w-16 h-16 rounded-full border-2 border-secondary flex items-center justify-center bg-white shadow-md">
                        <Icon className="w-8 h-8 text-secondary" />
                      </div>
                    </div>
                  )}
                  
                  {/* Step Card */}
                  <div
                    className={`w-full rounded-2xl p-6 shadow-sm bg-white relative ${
                      isEven
                        ? 'border-t-4 border-primary'
                        : 'border-b-4 border-secondary'
                    }`}
                  >
                    <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
                      STEP {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Icon below card (for even steps) */}
                  {isEven && (
                    <div className="mt-4">
                      <div className="w-16 h-16 rounded-full border-2 border-secondary flex items-center justify-center bg-white shadow-md">
                        <Icon className="w-8 h-8 text-secondary" />
                      </div>
                    </div>
                  )}
                </MotionDiv>
                
                {/* Arrow connector */}
                {!isLast && (
                  <div className="hidden md:flex items-center justify-center px-2 lg:px-4 flex-shrink-0">
                    <ChevronRightIcon className="w-8 h-8 text-secondary" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

