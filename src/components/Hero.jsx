import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { FaShieldAlt, FaUsers, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

import { useTranslation } from 'react-i18next'

function AnimatedCounter({ target, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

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
    <span ref={ref} className="text-gradient-gold font-heading font-extrabold text-3xl md:text-4xl">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gold/3 rounded-full blur-[100px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="container-gx relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center py-12">
        {/* Left Side */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-gold/20">
              <FaShieldAlt className="text-gold text-sm" />
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">🛡 GUARDX</span>
              <span className="text-text-secondary text-sm">— {t('home')}</span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants}>
            <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight">
              {t('heroTitle').split(' ').map((word, index) => (
                <span key={index} className={word === 'SECURITY' ? 'block text-gradient-gold' : 'block text-white'}>
                  {word}
                </span>
              ))}
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-text-secondary text-lg md:text-xl max-w-lg leading-relaxed font-light"
          >
            {t('heroDesc')}
          </motion.p>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-2">
            <motion.a
              href="#booking"
              onClick={(e) => { e.preventDefault(); document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' }) }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold text-base px-8 py-4 cursor-pointer"
            >
              {t('bookNow')}
              <FaArrowRight className="text-sm" />
            </motion.a>
            <motion.a
              href="#services"
              onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }) }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline-gold text-base px-8 py-4 cursor-pointer"
            >
              <HiSparkles />
              {t('exploreServices')}
            </motion.a>
          </motion.div>

          {/* Counters */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-8 mt-6 pt-6 border-t border-white/10"
          >
            {[
              { value: 5000, suffix: '+', label: 'Clients', icon: <FaUsers className="text-gold/60" /> },
              { value: 1000, suffix: '+', label: 'Guards', icon: <FaShieldAlt className="text-gold/60" /> },
              { value: 50, suffix: '+', label: 'Cities', icon: <FaMapMarkerAlt className="text-gold/60" /> },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  {stat.icon}
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <span className="text-text-muted text-sm uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="relative flex justify-center items-center"
        >
          {/* Glow behind image */}
          <div className="absolute w-80 h-80 bg-gold/10 rounded-full blur-[100px] z-0" />

          {/* Main Image Container */}
          <div className="relative z-10">
            {/* Premium Bodyguard Image */}
            <div className="relative w-72 h-96 md:w-96 md:h-[500px] rounded-3xl overflow-hidden gold-border-glow bg-bg-card flex items-center justify-center">
              <img
                src="/elite_bodyguard.png"
                alt="GUARDX Elite Bodyguard"
                className="w-full h-full object-cover select-none pointer-events-none"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              {/* Fallback placeholder if image fails to load */}
              <div className="hidden absolute inset-0 bg-gradient-to-br from-bg-card via-bg-card to-gold/10 flex-col items-center justify-center">
                <FaShieldAlt className="text-gold text-8xl mb-6 opacity-40" />
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-gold/30 to-gold/5 flex items-center justify-center mb-4">
                  <div className="w-32 h-32 rounded-full bg-bg-card flex items-center justify-center">
                    <FaShieldAlt className="text-gold text-5xl" />
                  </div>
                </div>
                <span className="text-text-muted text-sm mt-4 tracking-wider uppercase">Elite Protection</span>
              </div>
              {/* Overlay gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-bg-primary/80 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-4 md:-right-12 top-1/4 glass rounded-2xl p-5 z-20 pulse-glow"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center">
                  <FaShieldAlt className="text-bg-primary text-xl" />
                </div>
                <div>
                  <p className="text-white font-heading font-bold text-sm">YOUR SAFETY</p>
                  <p className="text-gold text-xs font-semibold tracking-wider">OUR PRIORITY</p>
                </div>
              </div>
            </motion.div>

            {/* Second Floating Element */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -left-4 md:-left-8 bottom-1/4 glass rounded-xl p-4 z-20"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success animate-pulse" />
                <span className="text-success text-xs font-semibold">24/7 Active</span>
              </div>
              <p className="text-text-secondary text-xs mt-1">Guards Online: <span className="text-gold font-bold">847</span></p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  )
}
