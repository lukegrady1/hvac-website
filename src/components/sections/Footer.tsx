import { motion, type TargetAndTransition } from 'framer-motion'
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react'
import { BUSINESS, NAV_LINKS, SERVICES } from '../../lib/constants'

export function Footer() {
  return (
    <footer style={{ background: '#0B1120', position: 'relative', overflow: 'hidden' }}>
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'linear-gradient(90deg, transparent, #06B6D4 40%, #F97316 60%, transparent)',
      }} />

      {/* Grid texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.025,
        backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
      }} />

      {/* Final CTA Banner */}
      <div style={{
        position: 'relative',
        padding: '64px 0',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        textAlign: 'center',
      }}>
        <div className="w-full px-5 sm:px-8 lg:px-16 xl:px-20">
          <motion.p
            style={{ color: '#475569', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Don't sweat it.
          </motion.p>
          <motion.h2
            style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: 'white', marginBottom: 24, fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Don't sleep in the heat.{' '}
            <span style={{
              background: 'linear-gradient(90deg, #F97316, #FB923C)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Call us now.
            </span>
          </motion.h2>
          <motion.a
            href={BUSINESS.phoneHref}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '14px 32px', borderRadius: 9999,
              background: 'linear-gradient(135deg, #F97316, #EA580C)',
              color: 'white', fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 16,
              boxShadow: '0 6px 30px rgba(249,115,22,0.42)',
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <Phone size={18} />
            {BUSINESS.phone}
          </motion.a>
          <p style={{ color: '#475569', fontSize: 12, marginTop: 10 }}>{BUSINESS.hours}</p>
        </div>
      </div>

      {/* Footer Links */}
      <div className="w-full px-5 sm:px-8 lg:px-16 xl:px-20" style={{ padding: '56px 0', position: 'relative' }}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 40 }}>

          {/* Brand Column */}
          <div>
            {/* Logo */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 13, color: 'white', lineHeight: 1.2 }}>
                KB Plumbing &amp; HVAC
              </div>
              <div style={{ fontSize: 11, color: '#06B6D4', marginTop: 2 }}>{BUSINESS.license}</div>
            </div>
            <p style={{ color: '#475569', fontSize: 13, lineHeight: 1.65, marginBottom: 18 }}>
              Owner-operated. Serving {BUSINESS.city} and western Massachusetts since {BUSINESS.founded}.
            </p>
            {/* Social icons */}
            <div style={{ display: 'flex', gap: 8 }}>
              {[Facebook, Instagram].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  style={{
                    width: 34, height: 34, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.09)',
                    color: '#64748B',
                  }}
                  whileHover={{ background: 'rgba(6,182,212,0.15)', color: '#06B6D4', borderColor: 'rgba(6,182,212,0.4)' } as TargetAndTransition}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 12, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
              Quick Links
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <motion.a
                    href={link.href}
                    style={{ color: '#64748B', fontSize: 13, fontWeight: 500 }}
                    whileHover={{ color: '#06B6D4' } as TargetAndTransition}
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 12, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
              Services
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <motion.a
                    href="#services"
                    style={{ color: '#64748B', fontSize: 13, fontWeight: 500 }}
                    whileHover={{ color: '#06B6D4' } as TargetAndTransition}
                  >
                    {s.title}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 12, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
              Contact
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li>
                <a href={BUSINESS.phoneHref} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#94A3B8', fontSize: 13 }}>
                  <Phone size={13} color="#F97316" style={{ flexShrink: 0 }} />
                  <span>{BUSINESS.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS.email}`} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, color: '#94A3B8', fontSize: 13, wordBreak: 'break-all' }}>
                  <Mail size={13} color="#06B6D4" style={{ flexShrink: 0, marginTop: 1 }} />
                  <span>{BUSINESS.email}</span>
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8, color: '#94A3B8', fontSize: 13 }}>
                <MapPin size={13} color="#10B981" style={{ flexShrink: 0, marginTop: 1 }} />
                <span>Western Massachusetts</span>
              </li>
            </ul>

            {/* Service areas */}
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#334155', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
                Service Areas
              </div>
              <p style={{ color: '#334155', fontSize: 11, lineHeight: 1.7 }}>
                {BUSINESS.serviceAreas.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between',
          gap: 12, marginTop: 48, paddingTop: 24,
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}>
          <p style={{ color: '#334155', fontSize: 12 }}>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="#" style={{ color: '#334155', fontSize: 12 }}>Privacy Policy</a>
            <a href="#" style={{ color: '#334155', fontSize: 12 }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
