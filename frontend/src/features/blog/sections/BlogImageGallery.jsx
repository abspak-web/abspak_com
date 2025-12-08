import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'
import SectionHeader from '../../../components/SectionHeader'
import blogImage1 from '../../../assets/blog/1.jpg'
import blogImage2 from '../../../assets/blog/2.jpg'
import blogImage3 from '../../../assets/blog/3.jpg'
import blogImage4 from '../../../assets/blog/4.jpg'

const images = [
  { src: blogImage1, alt: 'Blog image 1' },
  { src: blogImage2, alt: 'Blog image 2' },
  { src: blogImage3, alt: 'Blog image 3' },
  { src: blogImage4, alt: 'Blog image 4' },
]

export default function BlogImageGallery() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12"
        >
          <SectionHeader
            title="ABS Recent Visit to UK"
            subtitle="Exploring our partner universities and connecting with students across the United Kingdom"
            theme="light"
          />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 group bg-slate-100"
              variants={fadeInUp(0.1 * index)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100 flex items-center justify-center">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="max-w-full max-h-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

