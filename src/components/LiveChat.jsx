import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaComments, FaTimes, FaPaperPlane, FaShieldAlt } from 'react-icons/fa'

const botResponses = [
  'Hello! Welcome to GUARDX. How can I help you today?',
  'I can help you book security services, check availability, or answer questions about our services.',
  'Our security professionals are available 24/7. Would you like to make a booking?',
  'For immediate assistance, you can also call us at +91 123 456 7890.',
]

export default function LiveChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! 👋 Welcome to GUARDX. How can I help you today?', time: 'Now' },
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = { from: 'user', text: input, time: 'Now' }
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    setTimeout(() => {
      const botMsg = {
        from: 'bot',
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        time: 'Now',
      }
      setMessages((prev) => [...prev, botMsg])
    }, 1000)
  }

  return (
    <>
      {/* Chat Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center text-bg-primary shadow-lg shadow-gold/30 z-50"
        aria-label="Open live chat"
      >
        {open ? <FaTimes className="text-xl" /> : <FaComments className="text-xl" />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] glass-strong rounded-2xl flex flex-col overflow-hidden z-50 shadow-2xl shadow-black/50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-gold to-gold-light p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-bg-primary/20 flex items-center justify-center">
                <FaShieldAlt className="text-bg-primary" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-bg-primary text-sm">GUARDX Support</h4>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-800 animate-pulse" />
                  <span className="text-bg-primary/70 text-xs">Online</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`max-w-[80%] ${msg.from === 'user' ? 'self-end' : 'self-start'}`}
                >
                  <div className={`rounded-2xl px-4 py-3 text-sm ${
                    msg.from === 'user'
                      ? 'bg-gradient-to-r from-gold to-gold-light text-bg-primary rounded-br-sm'
                      : 'bg-white/5 text-white rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-text-muted text-[10px] mt-1 block px-1">
                    {msg.time}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type a message..."
                  className="input-gold text-sm py-2.5 flex-1"
                />
                <motion.button
                  onClick={handleSend}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-xl bg-gradient-to-r from-gold to-gold-light flex items-center justify-center text-bg-primary flex-shrink-0"
                >
                  <FaPaperPlane className="text-sm" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
