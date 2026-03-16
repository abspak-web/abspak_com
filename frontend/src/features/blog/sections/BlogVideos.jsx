import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'
import video1 from '../../../assets/videos/ielts-pte/VID-20251203-WA0054.mp4'
import video2 from '../../../assets/videos/ielts-pte/VID-20251203-WA0056.mp4'
import video3 from '../../../assets/videos/ielts-pte/VID-20251203-WA0057.mp4'
import video4 from '../../../assets/videos/ielts-pte/VID-20251203-WA0058.mp4'
import video5 from '../../../assets/videos/ielts-pte/VID-20251203-WA0060.mp4'
import video6 from '../../../assets/videos/ielts-pte/VID-20251203-WA0061.mp4'
import video7 from '../../../assets/videos/ielts-pte/VID-20251203-WA0063.mp4'
import video8 from '../../../assets/videos/ielts-pte/VID-20251203-WA0064.mp4'

const videos = [
  { src: video1, title: 'IELTS/PTE Student Review 1' },
  { src: video2, title: 'IELTS/PTE Student Review 2' },
  { src: video3, title: 'IELTS/PTE Student Review 3' },
  { src: video4, title: 'IELTS/PTE Student Review 4' },
  { src: video5, title: 'IELTS/PTE Student Review 5' },
  { src: video6, title: 'IELTS/PTE Student Review 6' },
  { src: video7, title: 'IELTS/PTE Student Review 7' },
  { src: video8, title: 'IELTS/PTE Student Review 8' },
]

export default function BlogVideos() {

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionHeader
            eyebrow="Student Testimonials"
            title="IELTS & PTE Student Reviews"
            subtitle="Hear from our successful students who achieved their desired scores with our guidance and support."
            alignment="center"
            theme="light"
            className="mb-12"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 bg-[#0F2B3D]"
            >
              <div className="aspect-video relative bg-[#0F2B3D] rounded-t-2xl">
                <video
                  src={video.src}
                  controls
                  className="w-full h-full object-contain"
                  preload="none"
                  loading="lazy"
                  playsInline
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="bg-[#0F2B3D] rounded-b-2xl p-4">
                <h3 className="text-white font-semibold text-sm md:text-base">{video.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

