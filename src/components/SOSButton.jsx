import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaExclamationTriangle, FaPhone, FaTimes, FaShieldAlt } from 'react-icons/fa'

export default function SOSButton() {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      {/* SOS Button */}
      <motion.button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 left-6 z-50"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Emergency SOS"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-danger rounded-full animate-ping opacity-30" />
          <div className="relative w-14 h-14 rounded-full bg-danger flex items-center justify-center text-white shadow-lg shadow-danger/30">
            <FaExclamationTriangle className="text-xl" />
          </div>
        </div>
      </motion.button>

      {/* SOS Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-3xl p-8 max-w-md w-full text-center relative"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <FaTimes />
              </button>

              <div className="w-20 h-20 rounded-full bg-danger/20 flex items-center justify-center mx-auto mb-6">
                <FaExclamationTriangle className="text-danger text-3xl" />
              </div>

              <h3 className="font-heading font-bold text-2xl text-white mb-3">Emergency SOS</h3>
              <p className="text-text-secondary text-sm mb-6">
                Are you in an emergency? We'll immediately dispatch our nearest security team to your location.
              </p>

              <div className="flex flex-col gap-3">
                <motion.a
                  href="tel:911"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl bg-danger text-white font-heading font-bold flex items-center justify-center gap-2 text-lg"
                >
                  <FaPhone /> Call Emergency (911)
                </motion.a>

                <motion.a
                  href="tel:+911234567890"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-gold to-gold-light text-bg-primary font-heading font-bold flex items-center justify-center gap-2"
                >
                  <FaShieldAlt /> Call GUARDX Helpline
                </motion.a>

                <button
                  onClick={() => setShowModal(false)}
                  className="w-full py-3 rounded-xl border border-white/20 text-text-secondary hover:text-white hover:border-white/40 transition-colors text-sm"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
