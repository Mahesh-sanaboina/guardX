import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaShieldAlt, FaEnvelope, FaArrowLeft } from 'react-icons/fa'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address')
      return
    }
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-gold/3 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-8 md:p-12 w-full max-w-md relative z-10"
      >
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-8">
          <FaShieldAlt className="text-gold text-3xl" />
          <div>
            <span className="text-gradient-gold font-heading font-extrabold text-2xl tracking-wider block leading-none">GUARDX</span>
            <span className="text-text-muted text-[0.5rem] tracking-[0.2em] uppercase">Security You Can Trust</span>
          </div>
        </Link>

        {sent ? (
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
              <FaEnvelope className="text-gold text-3xl" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-white mb-3">Check Your Email</h2>
            <p className="text-text-secondary text-sm mb-8">
              We've sent a password reset link to <span className="text-gold">{email}</span>. Please check your inbox.
            </p>
            <Link to="/login" className="btn-gold inline-flex">
              Back to Login
            </Link>
          </div>
        ) : (
          <>
            <h2 className="font-heading font-bold text-2xl text-white text-center mb-2">Forgot Password?</h2>
            <p className="text-text-secondary text-center text-sm mb-8">
              Enter your email and we'll send you a reset link.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  <FaEnvelope className="inline mr-2 text-gold text-xs" />Email Address
                </label>
                <input
                  type="email" value={email}
                  onChange={(e) => { setEmail(e.target.value); setError('') }}
                  placeholder="you@example.com" className="input-gold"
                />
                {error && <p className="text-danger text-xs mt-1">{error}</p>}
              </div>

              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-gold w-full py-3.5">
                Send Reset Link
              </motion.button>
            </form>

            <Link to="/login" className="flex items-center justify-center gap-2 text-gold text-sm mt-6 hover:text-gold-light transition-colors">
              <FaArrowLeft /> Back to Login
            </Link>
          </>
        )}
      </motion.div>
    </div>
  )
}
