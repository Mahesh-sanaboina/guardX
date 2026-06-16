import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaShieldAlt, FaCheck } from 'react-icons/fa'

const features = [
  { text: 'Verified Guards', desc: 'Every guard is thoroughly vetted and verified' },
  { text: 'Background Checked', desc: 'Complete criminal and reference checks' },
  { text: 'Licensed Professionals', desc: 'All guards hold valid security licenses' },
  { text: '24/7 Availability', desc: 'Round-the-clock service whenever you need' },
  { text: 'Quick Response', desc: 'Rapid deployment within hours of booking' },
  { text: 'Confidential Service', desc: 'Complete discretion guaranteed' },
  { text: 'Flexible Pricing', desc: 'Competitive rates with no hidden charges' },
]

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="why-choose-us" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-gx relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Why Choose <span className="text-gradient-gold">GUARDX</span>
          </h2>
          <p className="section-subtitle">
            We set the standard for professional security services. Here's what makes us different.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Left Features */}
          <div className="flex flex-col gap-6">
            {features.slice(0, 3).map((feature, i) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                className="flex items-start gap-4 group"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                  <FaCheck className="text-gold text-sm" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white mb-1 group-hover:text-gold transition-colors duration-300">
                    {feature.text}
                  </h4>
                  <p className="text-text-muted text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Shield */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center items-center"
          >
            <div className="relative">
              {/* Outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 w-64 h-64 rounded-full border border-gold/20 border-dashed"
              />
              {/* Middle ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-gold/10 border-dashed"
              />
              {/* Shield */}
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-gold/10 to-transparent flex items-center justify-center">
                <div className="w-40 h-40 rounded-full bg-bg-card border-2 border-gold/30 flex items-center justify-center pulse-glow">
                  <FaShieldAlt className="text-gold text-6xl" />
                </div>
              </div>
              {/* Floating dots */}
              {[0, 72, 144, 216, 288].map((deg, i) => (
                <motion.div
                  key={deg}
                  className="absolute w-3 h-3 rounded-full bg-gold"
                  style={{
                    top: `${50 + 48 * Math.sin((deg * Math.PI) / 180)}%`,
                    left: `${50 + 48 * Math.cos((deg * Math.PI) / 180)}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right Features */}
          <div className="flex flex-col gap-6">
            {features.slice(3).map((feature, i) => (
              <motion.div
                key={feature.text}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                className="flex items-start gap-4 group lg:flex-row-reverse lg:text-right"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                  <FaCheck className="text-gold text-sm" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-white mb-1 group-hover:text-gold transition-colors duration-300">
                    {feature.text}
                  </h4>
                  <p className="text-text-muted text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
