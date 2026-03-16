import { motion } from 'framer-motion'
import SectionHeader from '../../../components/SectionHeader'
import { fadeInUp } from '../../../components/motionConfig'
import studentImage from '../../../assets/imgs/uk-visa-success-student.jpg'

export default function VisaSuccessReviews() {
    return (
        <section className="py-20 bg-primary relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <SectionHeader
                    eyebrow="Success Stories"
                    title="Visa Success Reviews"
                    subtitle="Success stories of students who got visa for UK in the last year 2025"
                    theme="dark"
                    alignment="center"
                    className="mb-16"
                />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Review Card 1 - Focused on Mikael Khan */}
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl p-8 shadow-xl flex flex-col h-full"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 16.6569 20.6739 18 19.017 18H16.017C14.9124 18 14.017 18.8954 14.017 20V21H14.017ZM8.01691 21L8.01691 18C8.01691 16.8954 8.91234 16 10.0169 16H13.0169C13.5692 16 14.0169 15.5523 14.0169 15V9C14.0169 8.44772 13.5692 8 13.0169 8H9.01691C8.46462 8 8.01691 8.44772 8.01691 9V11C8.01691 11.5523 7.56919 12 7.01691 12H6.01691V5H16.0169V15C16.0169 16.6569 14.6738 18 13.0169 18H10.0169C8.91234 18 8.01691 18.8954 8.01691 20V21H8.01691Z" />
                            </svg>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>

                        <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
                            "The guidance provided by ABS for my UK study visa was exceptional. They made the entire process clear and stress-free. I received my visa promptly and am now excited to start my journey."
                        </p>

                        <div className="flex items-center gap-4 mt-auto">
                            <img
                                src={studentImage}
                                alt="Mikael Khan"
                                className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/10"
                            />
                            <div>
                                <h4 className="font-bold text-slate-900">Mikael Khan</h4>
                                <p className="text-sm text-slate-500">Student Visa Holder</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Placeholder for future reviews - kept consistent style but generic */}
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, delay: 0.1 }}
                        className="bg-white rounded-2xl p-8 shadow-xl flex flex-col h-full bg-opacity-90"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 16.6569 20.6739 18 19.017 18H16.017C14.9124 18 14.017 18.8954 14.017 20V21H14.017ZM8.01691 21L8.01691 18C8.01691 16.8954 8.91234 16 10.0169 16H13.0169C13.5692 16 14.0169 15.5523 14.0169 15V9C14.0169 8.44772 13.5692 8 13.0169 8H9.01691C8.46462 8 8.01691 8.44772 8.01691 9V11C8.01691 11.5523 7.56919 12 7.01691 12H6.01691V5H16.0169V15C16.0169 16.6569 14.6738 18 13.0169 18H10.0169C8.91234 18 8.01691 18.8954 8.01691 20V21H8.01691Z" />
                            </svg>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>
                        <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
                            "ABS Consultants helped me throughout the process of visa consultation & finding me the right choice to study my master studies, come and feel the difference with ABS Consultants."
                        </p>
                        <div className="flex items-center gap-4 mt-auto">
                            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-lg">
                                MO
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">M Osama</h4>
                                <p className="text-sm text-slate-500">MBA, University of Sunderland</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, delay: 0.2 }}
                        className="bg-white rounded-2xl p-8 shadow-xl flex flex-col h-full bg-opacity-90"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 16.6569 20.6739 18 19.017 18H16.017C14.9124 18 14.017 18.8954 14.017 20V21H14.017ZM8.01691 21L8.01691 18C8.01691 16.8954 8.91234 16 10.0169 16H13.0169C13.5692 16 14.0169 15.5523 14.0169 15V9C14.0169 8.44772 13.5692 8 13.0169 8H9.01691C8.46462 8 8.01691 8.44772 8.01691 9V11C8.01691 11.5523 7.56919 12 7.01691 12H6.01691V5H16.0169V15C16.0169 16.6569 14.6738 18 13.0169 18H10.0169C8.91234 18 8.01691 18.8954 8.01691 20V21H8.01691Z" />
                            </svg>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>
                        <p className="text-slate-600 mb-8 flex-grow leading-relaxed">
                            "Highly professional team. They guided me through every step of the application process and ensured I met all requirements."
                        </p>
                        <div className="flex items-center gap-4 mt-auto">
                            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-lg">
                                WK
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900">Waqas Khan</h4>
                                <p className="text-sm text-slate-500">Business Management</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
