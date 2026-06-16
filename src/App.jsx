import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useState, createContext } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import OTPVerification from './pages/OTPVerification'
import Dashboard from './pages/Dashboard'
import LiveChat from './components/LiveChat'
import SOSButton from './components/SOSButton'

export const ThemeContext = createContext()
export const AuthContext = createContext()

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [user, setUser] = useState(null)

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
      <AuthContext.Provider value={{ user, setUser }}>
        <div className={`min-h-screen transition-colors duration-300 bg-bg-primary text-text-primary ${darkMode ? '' : 'light-mode'}`}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <>
                  <Navbar />
                  <Home />
                  <LiveChat />
                  <SOSButton />
                </>
              } />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/otp-verification" element={<OTPVerification />} />
              <Route path="/dashboard/*" element={<Dashboard />} />
            </Routes>
          </AnimatePresence>
        </div>
      </AuthContext.Provider>
    </ThemeContext.Provider>
  )
}

export default App
