import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'CEO, TechCorp India',
    text: 'Professional and reliable security service. GUARDX provided exceptional bodyguard services for our corporate events. Highly recommended!',
    rating: 5,
    avatar: 'RK',
  },
  {
    name: 'Sarah Williams',
    role: 'Event Planner',
    text: 'Best event security experience. The team was punctual, professional, and incredibly thorough. Our guests felt completely safe throughout the entire event.',
    rating: 5,
    avatar: 'SW',
  },
  {
    name: 'Amit Patel',
    role: 'Hotel Manager, Grand Palace',
    text: 'Fast response and trusted guards. We\'ve been using GUARDX for our hotel security needs and the quality of service is consistently outstanding.',
    rating: 5,
    avatar: 'AP',
  },
  {
    name: 'Priya Sharma',
    role: 'Business Owner',
    text: 'GUARDX transformed our office security. Their verified professionals and 24/7 availability give us complete peace of mind. Truly world-class service.',
    rating: 5,
    avatar: 'PS',
  },
  {
    name: 'Michael Chen',
    role: 'VIP Client',
    text: 'Discreet, professional, and reliable. The executive protection team from GUARDX exceeded all expectations. I feel safe wherever I go.',
    rating: 5,
    avatar: 'MC',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isPaused])

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="testimonials section-padding relative overflow-hidden bg-bg-card/30 flex flex-col items-center justify-center w-full">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      <div className="container-gx relative z-10 w-full flex flex-col items-center justify-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col items-center justify-center w-full mb-12"
        >
          <h2 className="section-title text-center mx-auto w-full">
            What Our <span className="text-gradient-gold">Clients</span> Say
          </h2>
          <p className="section-subtitle text-center mx-auto w-full">
            Don't just take our word for it. Hear from those who trust us with their safety.
          </p>
        </motion.div>

        {/* Center aligned wrapper holding arrows and card */}
        <div
          className="relative flex items-center justify-center w-[90%] md:max-w-[700px] lg:max-w-[900px] mx-auto min-h-[350px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Navigation Arrow */}
          <button
            onClick={prev}
            className="prev-arrow absolute -left-6 md:-left-16 lg:-left-24 w-12 h-12 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/10 hover:text-gold-light hover:border-gold/50 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300 border border-gold/20 cursor-pointer z-20"
            aria-label="Previous testimonial"
          >
            <FaChevronLeft className="text-lg" />
          </button>

          {/* Testimonial Wrapper */}
          <div className="testimonial-wrapper w-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="testimonial-card active w-full bg-[#0A0A0A] border border-[rgba(212,175,55,0.2)] rounded-[24px] p-8 md:p-12 text-center flex flex-col items-center justify-center hover:border-gold/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] transition-all duration-500"
              >
                <FaQuoteLeft className="text-gold/20 text-4xl mx-auto mb-6" />

                {/* Stars */}
                <div className="flex justify-center gap-1.5 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <FaStar key={i} className="text-gold text-lg" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-white text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-light italic">
                  "{testimonials[current].text}"
                </p>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-bg-primary font-heading font-bold text-lg flex-shrink-0">
                    {testimonials[current].avatar}
                  </div>
                  <div className="text-left">
                    <h4 className="font-heading font-bold text-white text-base">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-gold text-xs font-semibold">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Navigation Arrow */}
          <button
            onClick={next}
            className="next-arrow absolute -right-6 md:-right-16 lg:-right-24 w-12 h-12 rounded-full glass flex items-center justify-center text-gold hover:bg-gold/10 hover:text-gold-light hover:border-gold/50 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300 border border-gold/20 cursor-pointer z-20"
            aria-label="Next testimonial"
          >
            <FaChevronRight className="text-lg" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === current ? 'bg-gold w-8' : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
