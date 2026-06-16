import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaShieldAlt, FaArrowLeft } from 'react-icons/fa'

export default function OTPVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [timer, setTimer] = useState(60)
  const inputRefs = useRef([])
  const navigate = useNavigate()

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000)
      return () => clearInterval(interval)
    }
  }, [timer])

  const handleChange = (i, value) => {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otp]
    newOtp[i] = value.slice(-1)
    setOtp(newOtp)
    setError('')
    if (value && i < 5) inputRefs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) {
      inputRefs.current[i - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const data = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    const newOtp = [...otp]
    data.split('').forEach((char, i) => { newOtp[i] = char })
    setOtp(newOtp)
    inputRefs.current[Math.min(data.length, 5)]?.focus()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const code = otp.join('')
    if (code.length < 6) {
      setError('Please enter the complete OTP')
      return
    }
    console.log('OTP:', code)
    navigate('/login')
  }

  const resendOtp = () => {
    setTimer(60)
    setOtp(['', '', '', '', '', ''])
    inputRefs.current[0]?.focus()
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

        <h2 className="font-heading font-bold text-2xl text-white text-center mb-2">Verify OTP</h2>
        <p className="text-text-secondary text-center text-sm mb-8">
          Enter the 6-digit code sent to your phone
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-3 mb-6">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (inputRefs.current[i] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={i === 0 ? handlePaste : undefined}
                className="w-12 h-14 md:w-14 md:h-16 text-center text-xl font-heading font-bold text-white bg-bg-card border-2 border-gold/20 rounded-xl focus:border-gold focus:shadow-[0_0_0_3px_rgba(212,175,55,0.1)] outline-none transition-all duration-300"
              />
            ))}
          </div>
          {error && <p className="text-danger text-xs text-center mb-4">{error}</p>}

          <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-gold w-full py-3.5">
            Verify OTP
          </motion.button>
        </form>

        <div className="text-center mt-6">
          {timer > 0 ? (
            <p className="text-text-muted text-sm">
              Resend OTP in <span className="text-gold font-bold">{timer}s</span>
            </p>
          ) : (
            <button onClick={resendOtp} className="text-gold text-sm hover:text-gold-light transition-colors font-medium">
              Resend OTP
            </button>
          )}
        </div>

        <Link to="/login" className="flex items-center justify-center gap-2 text-gold text-sm mt-6 hover:text-gold-light transition-colors">
          <FaArrowLeft /> Back to Login
        </Link>
      </motion.div>
    </div>
  )
}
