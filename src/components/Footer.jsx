import { motion } from 'framer-motion'
import { FaShieldAlt, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaArrowUp } from 'react-icons/fa'

const quickLinks = ['Home', 'Services', 'How It Works', 'Why Choose Us', 'Book Now', 'Contact']
const serviceLinks = ['Bodyguards', 'Event Security', 'Corporate Security', 'Executive Protection', 'Residential Security', 'Security Teams']
const socialLinks = [
  { icon: <FaFacebookF />, url: '#', label: 'Facebook' },
  { icon: <FaTwitter />, url: '#', label: 'Twitter' },
  { icon: <FaInstagram />, url: '#', label: 'Instagram' },
  { icon: <FaLinkedinIn />, url: '#', label: 'LinkedIn' },
  { icon: <FaYoutube />, url: '#', label: 'YouTube' },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative bg-bg-card/50 pt-20 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-gx relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <FaShieldAlt className="text-gold text-3xl" />
              <div>
                <span className="text-gradient-gold font-heading font-extrabold text-xl tracking-wider block leading-none">GUARDX</span>
                <span className="text-text-muted text-[0.55rem] tracking-[0.25em] uppercase">Security You Can Trust</span>
              </div>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              India's leading premium security services platform. Professional, verified, and available 24/7.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-secondary hover:bg-gold/20 hover:text-gold transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-lg">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-text-secondary text-sm hover:text-gold transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-lg">Our Services</h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a href="#services" className="text-text-secondary text-sm hover:text-gold transition-colors duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-lg">Contact Us</h4>
            <div className="flex flex-col gap-4">
              <a href="tel:+911234567890" className="flex items-center gap-3 text-text-secondary text-sm hover:text-gold transition-colors">
                <FaPhone className="text-gold flex-shrink-0" />
                +91 123 456 7890
              </a>
              <a href="mailto:info@guardx.com" className="flex items-center gap-3 text-text-secondary text-sm hover:text-gold transition-colors">
                <FaEnvelope className="text-gold flex-shrink-0" />
                info@guardx.com
              </a>
              <div className="flex items-start gap-3 text-text-secondary text-sm">
                <FaMapMarkerAlt className="text-gold flex-shrink-0 mt-0.5" />
                <span>123 Security Tower, Business District, Mumbai, India 400001</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="text-white text-sm font-semibold mb-3">Newsletter</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="input-gold text-sm py-2.5 flex-1"
                />
                <button className="btn-gold text-xs px-4 py-2.5 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm text-center md:text-left">
            © 2026 GUARDX. All Rights Reserved. | Designed with 🛡️ for your safety.
          </p>
          <div className="flex items-center gap-6 text-text-muted text-sm">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>

      {/* Scroll to Top */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -3 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-6 w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-bg-primary shadow-lg shadow-gold/20 z-40"
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  )
}
