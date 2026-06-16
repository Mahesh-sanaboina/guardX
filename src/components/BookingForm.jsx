import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { FaShieldAlt, FaUser, FaEnvelope, FaPhone, FaCalendar, FaClock, FaMapMarkerAlt, FaUsers, FaCheck } from 'react-icons/fa'

const serviceOptions = [
  'Bodyguards',
  'Event Security',
  'Corporate Security',
  'Executive Protection',
  'Residential Security',
  'Security Teams',
]

export default function BookingForm() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '', date: '', time: '',
    location: '', guards: '1', requirements: '',
  })

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email is required'
    if (!form.phone.match(/^\+?[\d\s-]{10,}$/)) newErrors.phone = 'Valid phone number is required'
    if (!form.service) newErrors.service = 'Please select a service'
    if (!form.date) newErrors.date = 'Date is required'
    if (!form.time) newErrors.time = 'Time is required'
    if (!form.location.trim()) newErrors.location = 'Location is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  return (
    <section id="booking" className="booking-section section-padding relative overflow-hidden flex justify-center items-center w-full">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-80 h-80 bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-gold/3 rounded-full blur-[120px]" />
      </div>

      <div className="booking-container container-gx relative z-10 w-full max-w-[1100px] mx-auto flex flex-col items-center justify-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col items-center justify-center w-full mb-12"
        >
          <h2 className="section-title text-center mx-auto w-full">
            Book Your <span className="text-gradient-gold">Security</span>
          </h2>
          <p className="section-subtitle text-center mx-auto w-full">
            Fill in the details below and we'll match you with the perfect security professional.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full animate-fade-in"
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass rounded-[24px] p-12 text-center border border-[rgba(212,175,55,0.2)] bg-[rgba(255,255,255,0.02)]"
            >
              <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
                <FaCheck className="text-success text-3xl" />
              </div>
              <h3 className="font-heading font-bold text-2xl text-white mb-3">Booking Submitted!</h3>
              <p className="text-text-secondary">We'll contact you shortly to confirm your booking. Thank you for choosing GUARDX.</p>
            </motion.div>
          ) : (
            <div className="w-full">
              <form
                id="booking-form-element"
                onSubmit={handleSubmit}
                className="booking-form bg-[rgba(255,255,255,0.02)] border border-[rgba(212,175,55,0.2)] rounded-[24px] p-8 md:p-12 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500 w-full"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      <FaUser className="inline mr-2 text-gold" />Full Name
                    </label>
                    <input
                      type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder="John Doe" className="input-gold"
                    />
                    {errors.name && <p className="text-danger text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      <FaEnvelope className="inline mr-2 text-gold" />Email
                    </label>
                    <input
                      type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="john@example.com" className="input-gold"
                    />
                    {errors.email && <p className="text-danger text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      <FaPhone className="inline mr-2 text-gold" />Phone Number
                    </label>
                    <input
                      type="tel" name="phone" value={form.phone} onChange={handleChange}
                      placeholder="+91 98765 43210" className="input-gold"
                    />
                    {errors.phone && <p className="text-danger text-xs mt-1">{errors.phone}</p>}
                  </div>

                  {/* Service Type */}
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      <FaShieldAlt className="inline mr-2 text-gold" />Service Type
                    </label>
                    <select
                      name="service" value={form.service} onChange={handleChange}
                      className="input-gold appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-bg-card">Select a service</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s} className="bg-bg-card">{s}</option>
                      ))}
                    </select>
                    {errors.service && <p className="text-danger text-xs mt-1">{errors.service}</p>}
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      <FaCalendar className="inline mr-2 text-gold" />Date
                    </label>
                    <input
                      type="date" name="date" value={form.date} onChange={handleChange}
                      className="input-gold"
                    />
                    {errors.date && <p className="text-danger text-xs mt-1">{errors.date}</p>}
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      <FaClock className="inline mr-2 text-gold" />Time
                    </label>
                    <input
                      type="time" name="time" value={form.time} onChange={handleChange}
                      className="input-gold"
                    />
                    {errors.time && <p className="text-danger text-xs mt-1">{errors.time}</p>}
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      <FaMapMarkerAlt className="inline mr-2 text-gold" />Location
                    </label>
                    <input
                      type="text" name="location" value={form.location} onChange={handleChange}
                      placeholder="Enter full address" className="input-gold"
                    />
                    {errors.location && <p className="text-danger text-xs mt-1">{errors.location}</p>}
                  </div>

                  {/* Number of Guards */}
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      <FaUsers className="inline mr-2 text-gold" />Number of Guards
                    </label>
                    <input
                      type="number" name="guards" value={form.guards} onChange={handleChange}
                      min="1" max="50" className="input-gold"
                    />
                  </div>
                </div>

                {/* Additional Requirements */}
                <div className="mt-6">
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Additional Requirements
                  </label>
                  <textarea
                    name="requirements" value={form.requirements} onChange={handleChange}
                    placeholder="Any special instructions or requirements..."
                    rows="4" className="input-gold resize-none"
                  />
                </div>
              </form>

              {/* button-wrapper */}
              <div className="button-wrapper flex justify-center mt-[30px] w-full">
                <motion.button
                  form="booking-form-element"
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-gold py-4 px-12 text-lg cursor-pointer"
                >
                  <FaShieldAlt />
                  BOOK SECURITY NOW
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
