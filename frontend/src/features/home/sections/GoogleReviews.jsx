
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import googleReviews from '../data/googleReviews'
import { ChevronRightIcon, ChevronLeftIcon, StarIcon } from '@heroicons/react/24/solid'
import logo from '../../../assets/imgs/logo.png'

// Google Logo Component
const GoogleLogo = () => (
    <svg viewBox="0 0 24 24" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
)

const StarRating = ({ rating = 5 }) => (
    <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className={`w-5 h-5 ${i < rating ? 'text-[#F4B400]' : 'text-gray-300'}`} />
        ))}
    </div>
)

export default function GoogleReviews() {
    const [startIndex, setStartIndex] = useState(0)
    const VISIBLE_COUNT_DESKTOP = 2

    const nextReview = () => {
        setStartIndex((prev) => (prev + 1) % googleReviews.length)
    }

    const prevReview = () => {
        setStartIndex((prev) => (prev - 1 + googleReviews.length) % googleReviews.length)
    }

    // Calculate visible items
    const visibleReviews = []
    for (let i = 0; i < VISIBLE_COUNT_DESKTOP; i++) {
        const index = (startIndex + i) % googleReviews.length
        visibleReviews.push({ ...googleReviews[index], uniqueKey: `review-${googleReviews[index].id}-${i}` })
    }

    return (
        <section className="py-16 bg-[#F8F9FA]">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-slate-800 drop-shadow-sm mb-2">
                        Testimonials
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">

                    {/* Left Side - Write a Review CTA */}
                    <div className="flex-shrink-0 w-full lg:w-80 flex flex-col items-center justify-center bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center h-full min-h-[300px]">
                        {/* Logo Container */}
                        <div className="w-48 h-24 flex items-center justify-center mb-6 overflow-hidden">
                            <img src={logo} alt="Paragon Overseas Education" className="w-full h-full object-contain" />
                            {/* Note: I adjusted w-32 h-32 to w-48 h-24 to better fit a potentially wide logo if needed, but object-contain handles it. Left it similar but wider container. */}
                        </div>
                        {/* Stars */}
                        <div className="flex gap-1 mb-8 justify-center">
                            {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-7 h-7 text-[#F4B400]" />)}
                        </div>

                        {/* Button */}
                        <a
                            href="https://www.google.com/maps/place/ABS+Education+Consultants+and+English+academy/@34.0001281,71.4955949,17z/data=!4m8!3m7!1s0x38d917f55fb83cc9:0xb8a675f7cd3d972d!8m2!3d34.0001281!4d71.4955949!9m1!1b1!16s%2Fg%2F11s4_sybtk?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 bg-[#333] text-white font-semibold rounded-md hover:bg-slate-700 transition-colors w-full"
                        >
                            Write A Review
                        </a>
                    </div>

                    {/* Right Side - Carousel */}
                    <div className="flex-1 w-full relative">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={prevReview}
                                className="hidden md:flex flex-shrink-0 w-12 h-12 items-center justify-center rounded-full bg-[#E8EAED] hover:bg-slate-300 text-slate-600 transition-colors"
                            >
                                <ChevronLeftIcon className="w-6 h-6" />
                            </button>

                            <div className="flex-1 overflow-hidden">
                                <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <AnimatePresence mode="popLayout">
                                        {visibleReviews.map((review) => (
                                            <motion.div
                                                key={review.uniqueKey}
                                                initial={{ opacity: 0, x: 50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -50 }}
                                                transition={{ duration: 0.3 }}
                                                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col h-full min-h-[300px]"
                                            >
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <img src={review.avatar} alt={review.name} className="w-10 h-10 rounded-full bg-slate-200" />
                                                        <div>
                                                            <h3 className="font-bold text-slate-900 text-sm">{review.name}</h3>
                                                            <p className="text-xs text-slate-500">{review.date}</p>
                                                        </div>
                                                    </div>
                                                    <GoogleLogo />
                                                </div>
                                                <div className="mb-3">
                                                    <StarRating rating={review.stars} />
                                                </div>
                                                <p className="text-slate-600 text-sm leading-relaxed">
                                                    {review.text}
                                                </p>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </motion.div>
                            </div>

                            <button
                                onClick={nextReview}
                                className="hidden md:flex flex-shrink-0 w-12 h-12 items-center justify-center rounded-full bg-[#E8EAED] hover:bg-slate-300 text-slate-600 transition-colors"
                            >
                                <ChevronRightIcon className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Mobile controls */}
                        <div className="flex md:hidden justify-center gap-4 mt-6">
                            <button onClick={prevReview} className="p-3 rounded-full bg-[#E8EAED] text-slate-600"><ChevronLeftIcon className="w-5 h-5" /></button>
                            <button onClick={nextReview} className="p-3 rounded-full bg-[#E8EAED] text-slate-600"><ChevronRightIcon className="w-5 h-5" /></button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
