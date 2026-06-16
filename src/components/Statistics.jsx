import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { FaCalendarCheck, FaUserShield, FaCity, FaSmile } from 'react-icons/fa'

function Counter({ target, suffix = '', duration = 2.5 }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration * 60)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return (
    <div ref={ref} className="text-center">
      <span className="text-gradient-gold font-heading font-black text-5xl md:text-6xl">
        {count.toLocaleString()}{suffix}
      </span>
    </div>
  )
}

const stats = [
  { icon: <FaCalendarCheck />, value: 5000, suffix: '+', label: 'Bookings' },
  { icon: <FaUserShield />, value: 1000, suffix: '+', label: 'Guards' },
  { icon: <FaCity />, value: 50, suffix: '+', label: 'Cities' },
  { icon: <FaSmile />, value: 98, suffix: '%', label: 'Satisfaction Rate' },
]

export default function Statistics() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-gold/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-gold/3 rounded-full blur-[100px]" />
      </div>

      <div className="container-gx relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="section-title">
            Trusted by <span className="text-gradient-gold">Thousands</span>
          </h2>
          <p className="section-subtitle">
            Numbers that speak for our commitment to excellence in security services.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 text-center group hover:border-gold/40 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-5 text-gold text-2xl group-hover:bg-gold/20 transition-colors duration-300">
                {stat.icon}
              </div>
              <Counter target={stat.value} suffix={stat.suffix} />
              <p className="text-text-secondary text-sm uppercase tracking-wider mt-3 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
