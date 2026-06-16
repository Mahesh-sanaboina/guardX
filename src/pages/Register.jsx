import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaShieldAlt, FaUser, FaEnvelope, FaPhone, FaLock, FaEye, FaEyeSlash, FaGoogle, FaFacebookF } from 'react-icons/fa'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
  }

  const getPasswordStrength = () => {
    const { password } = form
    if (!password) return { width: '0%', color: 'bg-white/10', label: '' }
    let score = 0
    if (password.length >= 8) score++
    if (/[A-Z]/.test(password)) score++
    if (/[0-9]/.test(password)) score++
    if (/[^A-Za-z0-9]/.test(password)) score++
    const levels = [
      { width: '25%', color: 'bg-danger', label: 'Weak' },
      { width: '50%', color: 'bg-warning', label: 'Fair' },
      { width: '75%', color: 'bg-gold', label: 'Good' },
      { width: '100%', color: 'bg-success', label: 'Strong' },
    ]
    return levels[Math.min(score, 4) - 1] || levels[0]
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email required'
    if (!form.phone.match(/^\+?[\d\s-]{10,}$/)) newErrors.phone = 'Valid phone required'
    if (form.password.length < 8) newErrors.password = 'Min 8 characters'
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords don\'t match'
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      console.log('Register:', form)
    }
  }

  const strength = getPasswordStrength()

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

        <h2 className="font-heading font-bold text-2xl text-white text-center mb-2">Create Account</h2>
        <p className="text-text-secondary text-center text-sm mb-8">Join GUARDX today</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <FaUser className="inline mr-2 text-gold text-xs" />Full Name
            </label>
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className="input-gold" />
            {errors.name && <p className="text-danger text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <FaEnvelope className="inline mr-2 text-gold text-xs" />Email
            </label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="input-gold" />
            {errors.email && <p className="text-danger text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <FaPhone className="inline mr-2 text-gold text-xs" />Phone
            </label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className="input-gold" />
            {errors.phone && <p className="text-danger text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <FaLock className="inline mr-2 text-gold text-xs" />Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password" value={form.password} onChange={handleChange}
                placeholder="••••••••" className="input-gold pr-12"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-gold transition-colors">
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {form.password && (
              <div className="mt-2">
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${strength.color}`}
                    initial={{ width: '0%' }}
                    animate={{ width: strength.width }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-xs mt-1 text-text-muted">Password strength: <span className="text-gold">{strength.label}</span></p>
              </div>
            )}
            {errors.password && <p className="text-danger text-xs mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <FaLock className="inline mr-2 text-gold text-xs" />Confirm Password
            </label>
            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••" className="input-gold" />
            {errors.confirmPassword && <p className="text-danger text-xs mt-1">{errors.confirmPassword}</p>}
          </div>

          <label className="flex items-start gap-2 cursor-pointer mt-1">
            <input type="checkbox" className="w-4 h-4 rounded border-gold/30 accent-gold mt-0.5" />
            <span className="text-text-secondary text-xs">I agree to the <a href="#" className="text-gold">Terms of Service</a> and <a href="#" className="text-gold">Privacy Policy</a></span>
          </label>

          <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-gold w-full py-3.5 mt-2">
            Create Account
          </motion.button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-text-muted text-xs uppercase tracking-wider">or</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <div className="flex gap-3">
          <button className="flex-1 py-3 rounded-xl border border-white/10 flex items-center justify-center gap-2 text-white hover:bg-white/5 transition-colors text-sm">
            <FaGoogle className="text-red-400" /> Google
          </button>
          <button className="flex-1 py-3 rounded-xl border border-white/10 flex items-center justify-center gap-2 text-white hover:bg-white/5 transition-colors text-sm">
            <FaFacebookF className="text-blue-400" /> Facebook
          </button>
        </div>

        <p className="text-center text-text-secondary text-sm mt-8">
          Already have an account?{' '}
          <Link to="/login" className="text-gold hover:text-gold-light transition-colors font-medium">Sign In</Link>
        </p>
      </motion.div>
    </div>
  )
}
