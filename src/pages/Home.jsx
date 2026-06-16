import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import Services from '../components/Services'
import HowItWorks from '../components/HowItWorks'
import WhyChooseUs from '../components/WhyChooseUs'
import WhoCanUse from '../components/WhoCanUse'
import Statistics from '../components/Statistics'
import Testimonials from '../components/Testimonials'
import BookingForm from '../components/BookingForm'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Hero />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <WhoCanUse />
      <Statistics />
      <Testimonials />
      <BookingForm />
      <Footer />
    </motion.div>
  )
}
