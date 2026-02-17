import { motion } from 'framer-motion'
import { Phone, CalendarCheck } from 'lucide-react'
import { BUSINESS } from '../../lib/constants'

export function MobileStickyNav() {
  const handleBook = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.div
      className="md:hidden"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 80,
        display: 'flex',
        boxShadow: '0 -8px 32px rgba(0,0,0,0.3)',
      }}
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.2, duration: 0.45, ease: 'easeOut' }}
    >
      <motion.button
        onClick={handleBook}
        style={{
          flex: 1,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: 4,
          padding: '12px 0',
          background: 'linear-gradient(135deg, #0891B2, #06B6D4)',
          color: 'white',
          fontFamily: 'Outfit, sans-serif',
          fontWeight: 700,
          fontSize: 13,
          minHeight: 60,
          border: 'none',
          cursor: 'pointer',
        }}
        whileTap={{ scale: 0.97 }}
      >
        <CalendarCheck size={20} />
        Book Online
      </motion.button>

      <motion.a
        href={BUSINESS.phoneHref}
        style={{
          flex: 1,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: 4,
          padding: '12px 0',
          background: 'linear-gradient(135deg, #F97316, #EA580C)',
          color: 'white',
          fontFamily: 'Outfit, sans-serif',
          fontWeight: 700,
          fontSize: 13,
          minHeight: 60,
        }}
        whileTap={{ scale: 0.97 }}
      >
        <Phone size={20} />
        Call Keith
      </motion.a>
    </motion.div>
  )
}
