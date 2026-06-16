import { useState, useEffect, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { FaShieldAlt, FaSun, FaMoon, FaGlobe } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import { ThemeContext } from '../App'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { darkMode, setDarkMode } = useContext(ThemeContext)
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()

  const navLinks = [
    { name: t('home'), href: '#home' },
    { name: t('services'), href: '#services' },
    { name: t('howItWorks'), href: '#how-it-works' },
    { name: t('whyChooseUs'), href: '#why-choose-us' },
    { name: t('contact'), href: '#booking' },
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'hi' : 'en'
    i18n.changeLanguage(nextLang)
    localStorage.setItem('guardx-lang', nextLang)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-strong shadow-lg shadow-black/30 py-4.5'
          : 'bg-transparent py-7.5'
      }`}
    >
      <div className="container-gx flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
          className="flex items-center gap-2.5 cursor-pointer group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative">
            <FaShieldAlt className="text-gold text-4xl transition-all duration-300 group-hover:text-gold-light" />
            <div className="absolute inset-0 bg-gold/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="text-gradient-gold font-heading font-extrabold text-2xl tracking-wider leading-none">
              GUARDX
            </span>
            <span className="text-text-muted text-[0.65rem] tracking-[0.25em] uppercase font-semibold">
              Security You Can Trust
            </span>
          </div>
        </motion.a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
              className="relative text-[16px] font-semibold text-text-secondary hover:text-white transition-colors duration-300 group cursor-pointer"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-gold to-gold-light group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">
          {/* Language Toggle Button */}
          <button
            onClick={toggleLanguage}
            title="Switch Language"
            className="text-text-secondary hover:text-gold transition-colors duration-300 text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <FaGlobe className="text-base" />
            <span className="uppercase text-xs font-bold font-heading">{i18n.language}</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            title="Toggle Light/Dark Mode"
            className="text-text-secondary hover:text-gold transition-colors duration-300 text-xl cursor-pointer"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

          <Link
            to="/login"
            className="text-[16px] font-semibold text-gold hover:text-gold-light transition-colors duration-300"
          >
            {t('login')}
          </Link>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleNavClick('#booking')}
            className="btn-gold text-[15px] px-7 py-3"
          >
            {t('bookNow')}
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white text-2xl z-50 relative"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-0 z-40 glass-strong lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8 pt-20">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-xl font-heading font-semibold text-white hover:text-gold transition-colors cursor-pointer"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col gap-4 mt-4"
              >
                <Link
                  to="/login"
                  className="btn-outline-gold text-center"
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Link>
                <button
                  onClick={() => handleNavClick('#booking')}
                  className="btn-gold"
                >
                  Book Now
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
