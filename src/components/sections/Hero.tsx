import { motion, type Variants, type TargetAndTransition } from 'framer-motion'
import { Phone, Shield, Star, Clock } from 'lucide-react'
import { BUSINESS, NAVBAR_HEIGHT } from '../../lib/constants'
import { LeadCaptureForm } from '../core/LeadCaptureForm'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
}

const TRUST_PILLS = [
  { icon: Shield, label: 'Licensed & Insured', color: '#10B981', fill: false },
  { icon: Star, label: `${BUSINESS.rating}★ Google Rated`, color: '#F59E0B', fill: true },
  { icon: Clock, label: '24/7 Emergency', color: '#06B6D4', fill: false },
] as const

const STATS = [
  { value: BUSINESS.yearsExp, unit: 'Yrs', label: 'Experience' },
  { value: `${BUSINESS.reviewCount}+`, unit: '', label: 'Happy Customers' },
  { value: '< 2', unit: 'Hr', label: 'Avg Response' },
] as const

export function Hero() {
  const bookOnline = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#0B1120',
        minHeight: '100dvh',
      }}
    >
      {/* Background layers */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 55% 60% at 8% 55%, rgba(6,182,212,0.14) 0%, transparent 70%), radial-gradient(ellipse 45% 50% at 92% 20%, rgba(249,115,22,0.1) 0%, transparent 65%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.03,
        backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
      }} />
      {/* Diagonal accent line */}
      <div style={{
        position: 'absolute', top: 0, right: '38%', width: 1, height: '100%',
        background: 'linear-gradient(180deg, transparent, rgba(6,182,212,0.12), transparent)',
        pointerEvents: 'none',
        transform: 'skewX(-12deg)',
      }} />

      {/* Navbar spacer */}
      <div style={{ height: NAVBAR_HEIGHT }} />

      {/* Main layout */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          minHeight: `calc(100dvh - ${NAVBAR_HEIGHT}px)`,
          gap: 0,
        }}
        className="flex-col lg:flex-row"
      >
        {/* LEFT: Copy */}
        <motion.div
          className="flex-1 w-full"
          style={{
            padding: 'clamp(32px, 5vw, 64px) clamp(20px, 5vw, 80px)',
            paddingRight: 'clamp(16px, 3vw, 40px)',
          }}
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Live badge */}
          <motion.div variants={item} style={{ marginBottom: 20 }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '5px 12px', borderRadius: 9999,
              background: 'rgba(16,185,129,0.12)',
              border: '1px solid rgba(16,185,129,0.3)',
              color: '#34D399', fontSize: 11, fontWeight: 700, letterSpacing: '0.05em',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
              ACCEPTING NEW CUSTOMERS
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: '-0.02em',
              color: 'white',
              marginBottom: 20,
              fontSize: 'clamp(2.6rem, 6vw, 5rem)',
            }}
          >
            Trusted Plumbing<br />
            &amp; HVAC{' '}
            <span className="text-gradient-cyan">in {BUSINESS.city}</span>
            <br />
            Done Right the<br className="sm:hidden" /> First Time.
          </motion.h1>

          {/* Subhead */}
          <motion.p
            variants={item}
            style={{
              color: 'rgba(255,255,255,0.62)',
              fontSize: 'clamp(14px, 2vw, 17px)',
              lineHeight: 1.65,
              maxWidth: 480,
              marginBottom: 24,
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Fast repairs, fair pricing, and{' '}
            <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>Keith's personal guarantee.</span>
            {' '}Same-day service available — because your home can't wait.
          </motion.p>

          {/* Trust pills */}
          <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {TRUST_PILLS.map(({ icon: Icon, label, color, fill }) => (
              <span
                key={label}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  padding: '6px 12px', borderRadius: 9999,
                  background: `${color}14`,
                  border: `1px solid ${color}38`,
                  color, fontSize: 12, fontWeight: 600,
                }}
              >
                <Icon size={12} fill={fill ? color : 'none'} />
                {label}
              </span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 36 }}>
            <motion.a
              href={BUSINESS.phoneHref}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 9,
                padding: '13px 26px', borderRadius: 9999,
                background: 'linear-gradient(135deg, #F97316, #EA580C)',
                color: 'white', fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 15,
                boxShadow: '0 4px 22px rgba(249,115,22,0.42)',
                minHeight: 50,
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Phone size={16} />
              {BUSINESS.phone}
            </motion.a>

            <motion.button
              onClick={bookOnline}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '13px 26px', borderRadius: 9999,
                background: 'transparent',
                border: '1.5px solid rgba(255,255,255,0.22)',
                color: 'white', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 15,
                minHeight: 50,
                cursor: 'pointer',
              }}
              whileHover={{ scale: 1.04, borderColor: 'rgba(6,182,212,0.7)' } as TargetAndTransition}
              whileTap={{ scale: 0.96 }}
            >
              Book Online
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={item}
            style={{
              display: 'flex', gap: 'clamp(20px, 4vw, 48px)',
              paddingTop: 24,
              borderTop: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            {STATS.map(stat => (
              <div key={stat.label}>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: 'white', fontSize: 'clamp(22px, 3vw, 30px)', lineHeight: 1.1 }}>
                  {stat.value}<span style={{ color: '#06B6D4', fontSize: '0.6em' }}>{stat.unit}</span>
                </div>
                <div style={{ color: '#475569', fontSize: 11, marginTop: 3, fontWeight: 500 }}>{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT: Form */}
        <motion.div
          className="w-full lg:w-auto"
          style={{
            padding: 'clamp(16px, 3vw, 40px) clamp(20px, 5vw, 64px)',
            paddingLeft: 'clamp(16px, 3vw, 40px)',
            flexShrink: 0,
          }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div style={{ width: '100%', maxWidth: 420 }} className="mx-auto lg:mx-0">
            <LeadCaptureForm />
          </div>
        </motion.div>
      </div>

      {/* Wave */}
      <div style={{ position: 'relative', overflow: 'hidden', lineHeight: 0, marginTop: -1 }}>
        <svg viewBox="0 0 1440 52" fill="none" style={{ width: '100%', display: 'block', height: 52 }} preserveAspectRatio="none">
          <path d="M0,32 C480,68 960,0 1440,32 L1440,52 L0,52 Z" fill="#F8FAFC" />
        </svg>
      </div>
    </section>
  )
}
