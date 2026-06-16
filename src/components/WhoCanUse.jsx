import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaUser, FaCalendarAlt, FaBriefcase, FaHotel, FaBuilding, FaCrown } from 'react-icons/fa'

const audiences = [
  { icon: <FaUser />, emoji: '👤', title: 'Individuals & Families', desc: 'Personal safety for you and your loved ones at home or on the go.' },
  { icon: <FaCalendarAlt />, emoji: '🎉', title: 'Event Organizers', desc: 'Seamless security coverage for weddings, concerts, and corporate events.' },
  { icon: <FaBriefcase />, emoji: '💼', title: 'Businesses & Offices', desc: 'Protect your workplace, employees, and business assets 24/7.' },
  { icon: <FaHotel />, emoji: '🏨', title: 'Hotels & Resorts', desc: 'Premium security services for hospitality and tourism venues.' },
  { icon: <FaBuilding />, emoji: '🏛️', title: 'Corporate Organizations', desc: 'Enterprise-level security for large corporations and institutions.' },
  { icon: <FaCrown />, emoji: '👑', title: 'VIP Clients', desc: 'Exclusive, discreet protection for high-profile individuals.' },
]

export default function WhoCanUse() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="section-padding relative overflow-hidden bg-bg-card/30">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      <div className="container-gx relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Who Can Use <span className="text-gradient-gold">GUARDX</span>
          </h2>
          <p className="section-subtitle">
            From individuals to enterprises, GUARDX serves everyone who values safety.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="card-premium group cursor-pointer text-center"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gold/15 to-gold/5 flex items-center justify-center mx-auto mb-5 group-hover:from-gold/25 group-hover:to-gold/10 transition-all duration-300">
                <span className="text-4xl">{item.emoji}</span>
              </div>
              <h3 className="font-heading font-bold text-lg text-white mb-3 group-hover:text-gold transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
