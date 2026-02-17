import { useState } from 'react'
import { motion, AnimatePresence, type TargetAndTransition } from 'framer-motion'
import { Phone, Menu, X, Zap } from 'lucide-react'
import { BUSINESS, NAV_LINKS, NAVBAR_HEIGHT } from '../../lib/constants'
import { useScrollPosition } from '../../hooks/useScrollPosition'

// Urgency bar: ~32px, Nav row: 56px = 88px total (matches NAVBAR_HEIGHT)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { isScrolled } = useScrollPosition()

  const scrollTo = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navBg = isScrolled
    ? 'rgba(11,17,32,0.95)'
    : 'transparent'

  return (
    <>
      {/* Fixed header */}
      <motion.header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: navBg,
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(20px)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          transition: 'background 0.3s, backdrop-filter 0.3s',
        }}
        initial={{ y: -NAVBAR_HEIGHT }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Urgency bar */}
        <div style={{
          background: 'linear-gradient(90deg, #C2410C, #EA580C, #F97316, #EA580C, #C2410C)',
          color: 'white',
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.04em',
          textAlign: 'center',
          padding: '7px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}>
          <Zap size={11} />
          HEAT WAVE ALERT — Priority scheduling available for AC repairs today.
          <Zap size={11} />
        </div>

        {/* Nav row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 56,
          padding: '0 24px',
        }}>
          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 14, color: 'white', lineHeight: 1.2 }}>
              KB Plumbing &amp; HVAC
            </div>
            <div style={{ fontSize: 10, color: '#06B6D4', fontWeight: 600 }}>
              {BUSINESS.license}
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex" style={{ gap: 4 }}>
            {NAV_LINKS.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                style={{
                  color: 'rgba(255,255,255,0.75)',
                  fontSize: 13,
                  fontWeight: 500,
                  padding: '6px 14px',
                  borderRadius: 9999,
                  transition: 'color 0.2s, background 0.2s',
                  fontFamily: 'Inter, sans-serif',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = 'white'
                  el.style.background = 'rgba(255,255,255,0.08)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = 'rgba(255,255,255,0.75)'
                  el.style.background = 'transparent'
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* 24/7 badge */}
            <div
              className="hidden lg:flex"
              style={{
                alignItems: 'center',
                gap: 6,
                padding: '5px 12px',
                borderRadius: 9999,
                background: 'rgba(16,185,129,0.12)',
                border: '1px solid rgba(16,185,129,0.3)',
                color: '#34D399',
                fontSize: 11,
                fontWeight: 700,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              24/7 Emergency
            </div>

            {/* Call Now CTA */}
            <motion.a
              href={BUSINESS.phoneHref}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '8px 18px',
                borderRadius: 9999,
                background: 'linear-gradient(135deg, #F97316, #EA580C)',
                color: 'white',
                fontSize: 13,
                fontWeight: 700,
                fontFamily: 'Outfit, sans-serif',
                whiteSpace: 'nowrap',
                boxShadow: '0 2px 12px rgba(249,115,22,0.4)',
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Phone size={13} />
              <span className="hidden sm:inline">Call Now</span>
            </motion.a>

            {/* Mobile hamburger */}
            <button
              className="md:hidden"
              onClick={() => setOpen(!open)}
              style={{ color: 'white', padding: 4 }}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 95,
                width: 280,
                background: '#0B1120',
                borderLeft: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', flexDirection: 'column',
                padding: '80px 24px 32px',
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            >
              <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 'auto' }}>
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    style={{
                      textAlign: 'left',
                      padding: '12px 16px',
                      borderRadius: 12,
                      color: 'rgba(255,255,255,0.85)',
                      fontFamily: 'Outfit, sans-serif',
                      fontWeight: 600,
                      fontSize: 18,
                    }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ background: 'rgba(255,255,255,0.07)', color: 'white' } as TargetAndTransition}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>
              <motion.a
                href={BUSINESS.phoneHref}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  padding: '14px 24px',
                  borderRadius: 9999,
                  background: 'linear-gradient(135deg, #F97316, #EA580C)',
                  color: 'white',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 800,
                  fontSize: 16,
                  boxShadow: '0 4px 20px rgba(249,115,22,0.35)',
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Phone size={16} />
                {BUSINESS.phone}
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
