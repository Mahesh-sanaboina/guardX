import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaShieldAlt, FaEnvelope, FaLock, FaGoogle, FaFacebookF, FaEye, FaEyeSlash } from 'react-icons/fa'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.email) newErrors.email = 'Email is required'
    if (!form.password) newErrors.password = 'Password is required'
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      // API call here
      console.log('Login:', form)
    }
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-gold/3 rounded-full blur-[120px]" />
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-strong rounded-3xl p-8 md:p-12 w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-8">
          <FaShieldAlt className="text-gold text-3xl" />
          <div>
            <span className="text-gradient-gold font-heading font-extrabold text-2xl tracking-wider block leading-none">GUARDX</span>
            <span className="text-text-muted text-[0.5rem] tracking-[0.2em] uppercase">Security You Can Trust</span>
          </div>
        </Link>

        <h2 className="font-heading font-bold text-2xl text-white text-center mb-2">Welcome Back</h2>
        <p className="text-text-secondary text-center text-sm mb-8">Sign in to your account</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              <FaEnvelope className="inline mr-2 text-gold text-xs" />Email
            </label>
            <input
              type="email" name="email" value={form.email} onChange={handleChange}
              placeholder="you@example.com" className="input-gold"
            />
            {errors.email && <p className="text-danger text-xs mt-1">{errors.email}</p>}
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
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-gold transition-colors"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <p className="text-danger text-xs mt-1">{errors.password}</p>}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-gold/30 accent-gold" />
              <span className="text-text-secondary text-sm">Remember me</span>
            </label>
            <Link to="/forgot-password" className="text-gold text-sm hover:text-gold-light transition-colors">
              Forgot Password?
            </Link>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-gold w-full py-3.5 mt-2"
          >
            Sign In
          </motion.button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-text-muted text-xs uppercase tracking-wider">or continue with</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Social Login */}
        <div className="flex gap-3">
          <button className="flex-1 py-3 rounded-xl border border-white/10 flex items-center justify-center gap-2 text-white hover:bg-white/5 transition-colors text-sm">
            <FaGoogle className="text-red-400" /> Google
          </button>
          <button className="flex-1 py-3 rounded-xl border border-white/10 flex items-center justify-center gap-2 text-white hover:bg-white/5 transition-colors text-sm">
            <FaFacebookF className="text-blue-400" /> Facebook
          </button>
        </div>

        <p className="text-center text-text-secondary text-sm mt-8">
          Don't have an account?{' '}
          <Link to="/register" className="text-gold hover:text-gold-light transition-colors font-medium">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
