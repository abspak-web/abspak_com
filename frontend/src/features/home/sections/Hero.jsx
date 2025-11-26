import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import landmarksImage from '../../../assets/imgs/1.jpeg'

const MotionDiv = motion.div

const universities = [
  { name: 'University of East Anglia', short: 'UEA' },
  { name: 'University of East London', short: 'UEL' },
  { name: 'Ulster University', locations: 'London, Birmingham, Manchester' },
  { name: 'University of Gloucestershire', locations: 'Cheltenham & Gloucester' },
  { name: 'Teesside University', short: 'TU' },
  { name: 'Glasgow Caledonian University', short: 'GCU' },
  { name: 'University of Sunderland', short: 'US' },
  { name: 'Northumbria University', locations: 'Newcastle' },
  { name: "Queen's University Belfast", short: 'QUB' },
]

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-gray-100">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle,_#d1d5db_1px,_transparent_1px)] bg-[size:20px_20px]" />
      
      {/* Bottom green field effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-green-500/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Landmarks Collage */}
          <MotionDiv
            className="relative"
            variants={fadeInUp()}
            initial="hidden"
            animate="visible"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={landmarksImage}
                alt="International landmarks collage"
                className="w-full h-auto object-cover"
              />
              {/* Carousel navigation arrows */}
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition"
                aria-label="Previous slide"
              >
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition"
                aria-label="Next slide"
              >
                <svg
                  className="w-5 h-5 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </MotionDiv>

          {/* Right Side - Intake Text and University Logos */}
          <MotionDiv
            className="space-y-6"
            variants={fadeInUp(0.2)}
            initial="hidden"
            animate="visible"
          >
            {/* Airplane graphic with dashed line */}
            <div className="relative">
              <div className="absolute -left-8 top-0">
                <svg
                  className="w-12 h-12 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                </svg>
              </div>
              <div className="absolute -left-4 top-6 w-16 border-t-2 border-dashed border-yellow-400" />
            </div>

            {/* Main Intake Text */}
            <div className="relative">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-[#3AB9CE] to-[#163F58] bg-clip-text text-transparent">
                  JANUARY 2026
                </span>
                <br />
                <span className="bg-gradient-to-r from-[#3AB9CE] to-[#163F58] bg-clip-text text-transparent">
                  INTAKE
                </span>
              </h1>
              
              {/* White airplane graphic */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2">
                <svg
                  className="w-16 h-16 md:w-20 md:h-20 text-white opacity-80"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                </svg>
              </div>
            </div>

            {/* University Logos Container */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {universities.map((uni, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    <div className="text-xs font-semibold text-primary text-center">
                      {uni.short || uni.name.split(' ')[0]}
                    </div>
                    {uni.locations && (
                      <div className="text-[10px] text-gray-500 text-center mt-1">
                        {uni.locations}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  )
}

