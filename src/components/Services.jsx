import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaUserShield, FaCalendarCheck, FaBuilding, FaShieldAlt, FaHome, FaUsers } from 'react-icons/fa'

const services = [
  {
    icon: <FaUserShield />,
    emoji: '👮',
    title: 'Bodyguards',
    desc: 'Personal protection from trained professionals for your safety on the go.',
  },
  {
    icon: <FaCalendarCheck />,
    emoji: '🎪',
    title: 'Event Security',
    desc: 'Comprehensive event protection for concerts, conferences, and gatherings.',
  },
  {
    icon: <FaBuilding />,
    emoji: '🏢',
    title: 'Corporate Security',
    desc: 'Safeguard your business with enterprise-grade security solutions.',
  },
  {
    icon: <FaShieldAlt />,
    emoji: '🛡',
    title: 'Executive Protection',
    desc: 'Elite close protection services for VIPs and high-profile individuals.',
  },
  {
    icon: <FaHome />,
    emoji: '🏠',
    title: 'Residential Security',
    desc: 'Round-the-clock protection for your home and family.',
  },
  {
    icon: <FaUsers />,
    emoji: '👥',
    title: 'Security Teams',
    desc: 'Deploy full security teams for large-scale operations and venues.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Services() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-gx relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col items-center justify-center w-full"
        >
          <h2 className="section-title text-center mx-auto w-full">
            Our <span className="text-gradient-gold">Services</span>
          </h2>
          <p className="section-subtitle text-center mx-auto w-full">
            Premium security solutions tailored to your needs. Every service backed by verified professionals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              whileHover={{ scale: 1.03, y: -8 }}
              className="card-premium group cursor-pointer relative overflow-hidden"
            >
              {/* Shimmer overlay on hover */}
              <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-5 group-hover:from-gold/30 group-hover:to-gold/10 transition-all duration-300">
                <span className="text-3xl">{service.emoji}</span>
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-gold transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-text-secondary text-sm leading-relaxed">
                {service.desc}
              </p>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold to-gold-light group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
