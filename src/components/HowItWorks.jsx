import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  { icon: '📞', title: 'Choose Service', desc: 'Select from our range of professional security services.' },
  { icon: '📅', title: 'Pick Date & Location', desc: 'Set your preferred date, time, and location.' },
  { icon: '🛡', title: 'Get Matched', desc: 'Our AI matches you with the best security professionals.' },
  { icon: '✅', title: 'Confirm Booking', desc: 'Review details and confirm your booking.' },
  { icon: '👮', title: 'Service Delivered', desc: 'Your security professional arrives on time.' },
  { icon: '💳', title: 'Secure Payment', desc: 'Pay securely after service completion.' },
]

export default function HowItWorks() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="how-it-works" className="section-padding relative overflow-hidden bg-bg-card/30">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      <div className="container-gx relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col items-center justify-center w-full"
        >
          <h2 className="section-title text-center mx-auto w-full">
            How <span className="text-gradient-gold">GUARDX</span> Works
          </h2>
          <p className="section-subtitle text-center mx-auto w-full">
            Getting professional security has never been easier. Six simple steps to your safety.
          </p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting Line */}
          <div className="absolute top-16 left-0 right-0 h-[2px] bg-bg-card-hover z-0">
            <motion.div
              initial={{ width: '0%' }}
              animate={inView ? { width: '100%' } : {}}
              transition={{ duration: 2, ease: 'easeInOut', delay: 0.5 }}
              className="h-full bg-gradient-to-r from-gold via-gold-light to-gold"
            />
          </div>

          <div className="grid grid-cols-6 gap-4 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className="w-32 h-32 rounded-full bg-bg-card border-2 border-gold/30 flex flex-col items-center justify-center mb-4 cursor-pointer hover:border-gold transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.2)]"
                >
                  <span className="text-4xl mb-1">{step.icon}</span>
                  <span className="text-gold text-xs font-bold tracking-wider">STEP {i + 1}</span>
                </motion.div>

                <h4 className="font-heading font-bold text-white text-sm mb-2">{step.title}</h4>
                <p className="text-text-muted text-xs leading-relaxed px-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden relative pl-8">
          {/* Vertical Line */}
          <div className="absolute left-4 top-0 bottom-0 w-[2px] bg-bg-card-hover">
            <motion.div
              initial={{ height: '0%' }}
              animate={inView ? { height: '100%' } : {}}
              transition={{ duration: 2, ease: 'easeInOut', delay: 0.3 }}
              className="w-full bg-gradient-to-b from-gold via-gold-light to-gold"
            />
          </div>

          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                className="flex items-start gap-5 relative"
              >
                {/* Dot on line */}
                <div className="absolute -left-8 top-4 w-4 h-4 rounded-full bg-gold border-4 border-bg-primary z-10" />

                <div className="glass rounded-2xl p-5 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{step.icon}</span>
                    <div>
                      <span className="text-gold text-xs font-bold tracking-wider">STEP {i + 1}</span>
                      <h4 className="font-heading font-bold text-white">{step.title}</h4>
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
