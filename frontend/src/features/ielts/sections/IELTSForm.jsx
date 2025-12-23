import { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '../../../components/motionConfig'

export default function IELTSForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    timing: '',
    duration: '',
    office: '',
    agreeTerms: false,
    contactMe: false,
    receiveEmails: false,
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          variants={fadeInUp()}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
              Register Now
            </h2>
          </div>

          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary/20 mb-6">
                <svg className="w-10 h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-2">Thank you for filling out your information!</h3>
              <p className="text-slate-600">We will get back to you at earliest</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                  />
                </div>
                <div>
                  <label htmlFor="mobile" className="block text-sm font-medium text-slate-700 mb-2">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    id="mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Your preferred Timings
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {['9.00am to 11.00am', '3.00pm to 5.00pm'].map((timing) => (
                    <label key={timing} className="flex items-center p-3 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition">
                      <input
                        type="radio"
                        name="timing"
                        value={timing}
                        checked={formData.timing === timing}
                        onChange={handleChange}
                        required
                        className="mr-3 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-slate-700">{timing}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Course Duration
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {['4 Weeks', '8 Weeks', '12 Weeks'].map((duration) => (
                    <label key={duration} className="flex items-center p-3 border border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 transition">
                      <input
                        type="radio"
                        name="duration"
                        value={duration}
                        checked={formData.duration === duration}
                        onChange={handleChange}
                        required
                        className="mr-3 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-slate-700">{duration}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="office" className="block text-sm font-medium text-slate-700 mb-2">
                  Office
                </label>
                <select
                  id="office"
                  name="office"
                  value={formData.office}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                >
                  <option value="">Select an office</option>
                  <option value="Lahore - DHA">Lahore - DHA</option>
                  <option value="Lahore - Gulberg">Lahore - Gulberg</option>
                  <option value="Lahore - Johar Town">Lahore - Johar Town</option>
                  <option value="Karachi - DHA">Karachi - DHA</option>
                  <option value="Karachi - PECHS">Karachi - PECHS</option>
                  <option value="Karachi - Gulistan-e-Johar">Karachi - Gulistan-e-Johar</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Gujranwala">Gujranwala</option>
                  <option value="Peshawar - 1st Floor, Dehleez Food, University Rd, Next to Allied Bank, Opposite Custom House, Shaheen Town, Peshawar, 25000">Peshawar - 1st Floor, Dehleez Food, University Rd, Next to Allied Bank, Opposite Custom House, Shaheen Town, Peshawar, 25000</option>
                  <option value="Mardan">Mardan</option>
                </select>
              </div>

              <div className="space-y-4 pt-4">
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    required
                    className="mt-1 mr-3 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-slate-700">
                    ABS will not share your details with others without your permission: I agree to ABS Terms and privacy policy.
                  </span>
                </label>
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    name="contactMe"
                    checked={formData.contactMe}
                    onChange={handleChange}
                    className="mt-1 mr-3 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-slate-700">
                    Please contact me by phone or email to assist my enquiry
                  </span>
                </label>
                <label className="flex items-start">
                  <input
                    type="checkbox"
                    name="receiveEmails"
                    checked={formData.receiveEmails}
                    onChange={handleChange}
                    className="mt-1 mr-3 text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-slate-700">
                    I'd love to get useful emails from ABS about study abroad, scholarships and IELTS
                  </span>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white font-semibold px-8 py-4 rounded-lg hover:bg-primary-dark transition shadow-lg hover:shadow-xl"
                >
                  Book a Free Appointment
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

