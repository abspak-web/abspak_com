import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import visaImage from '../../../assets/imgs/uk-study-visa.png'
import { CheckCircleIcon } from '@heroicons/react/24/solid'

export default function UKStudyVisa() {
    const requirements = [
        'Official academic documents',
        'Personal statement',
        'Letters of recommendation',
        'Resume',
        'Passport copy'
    ]

    return (
        <section className="py-20 bg-primary relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Content Column */}
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <SectionHeader
                            eyebrow="Student Visa Guide"
                            title="UK Study Visa from Pakistan"
                            subtitle="A Guide to the UK Study Visa process"
                            theme="dark"
                            alignment="left"
                        />

                        <p className="text-slate-300 leading-relaxed text-lg">
                            It is important that students willing to apply for this visa be able to know some of the steps involved in the process of getting a study visa to the United Kingdom. Below are the academic and English language requirements, as well as necessary documentation and fees to consider:
                        </p>

                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-inner">
                            <ul className="space-y-4">
                                {requirements.map((req, index) => (
                                    <li key={index} className="flex items-center gap-4 group">
                                        <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/40 transition-colors">
                                            <CheckCircleIcon className="w-5 h-5 text-secondary" />
                                        </div>
                                        <span className="text-slate-200 text-lg font-medium group-hover:text-white transition-colors">{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>

                    {/* Image Column */}
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 group">
                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                            <img
                                src={visaImage}
                                alt="UK Study Visa Documents"
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-10" />
                        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
