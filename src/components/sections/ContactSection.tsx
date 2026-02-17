import { motion, type TargetAndTransition } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { BUSINESS } from '../../lib/constants'
import { LeadCaptureForm } from '../core/LeadCaptureForm'

const INFO = [
  { icon: Phone, label: 'Phone', value: BUSINESS.phone, href: BUSINESS.phoneHref, color: '#F97316' },
  { icon: Mail, label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}`, color: '#06B6D4' },
  { icon: MapPin, label: 'Address', value: BUSINESS.address, href: '#', color: '#10B981' },
  { icon: Clock, label: 'Hours', value: BUSINESS.hours, href: '#', color: '#8B5CF6' },
]

export function ContactSection() {
  return (
    <section id="contact" style={{ background: '#0B1120', padding: '88px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Background accents */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(6,182,212,0.07) 0%, transparent 70%)' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.025, backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

      <div className="w-full px-5 sm:px-8 lg:px-16 xl:px-20" style={{ position: 'relative' }}>
        <motion.div
          style={{ textAlign: 'center', marginBottom: 56 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span style={{
            display: 'inline-block', padding: '4px 14px', borderRadius: 9999,
            background: 'rgba(6,182,212,0.12)', border: '1px solid rgba(6,182,212,0.28)',
            color: '#06B6D4', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', marginBottom: 14,
          }}>
            Get In Touch
          </span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(1.9rem, 4vw, 2.9rem)', color: 'white', marginBottom: 10 }}>
            Ready to Get Started?
          </h2>
          <p style={{ color: '#64748B', fontSize: 15, maxWidth: 480, margin: '0 auto', lineHeight: 1.65 }}>
            Fill out the form and Keith calls you back within 15 minutes. For immediate service, call now.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2" style={{ gap: 'clamp(32px, 5vw, 80px)', alignItems: 'start' }}>
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
              {INFO.map(item => {
                const Icon = item.icon
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 14,
                      padding: '14px 16px', borderRadius: 12,
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      transition: 'background 0.2s, border-color 0.2s',
                    }}
                    whileHover={{ x: 4, borderColor: `${item.color}50`, background: 'rgba(255,255,255,0.07)' } as TargetAndTransition}
                  >
                    <div style={{
                      width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                      background: `${item.color}18`, border: `1px solid ${item.color}38`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={16} color={item.color} />
                    </div>
                    <div>
                      <div style={{ color: '#64748B', fontSize: 10, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 2 }}>
                        {item.label}
                      </div>
                      <div style={{ color: 'rgba(255,255,255,0.82)', fontSize: 13, fontWeight: 500 }}>
                        {item.value}
                      </div>
                    </div>
                  </motion.a>
                )
              })}
            </div>

            {/* Service areas */}
            <div style={{ padding: '18px 16px', borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, color: 'white', fontSize: 13, marginBottom: 12 }}>
                Service Areas
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {BUSINESS.serviceAreas.map(area => (
                  <span key={area} style={{
                    padding: '3px 10px', borderRadius: 9999, fontSize: 11, fontWeight: 600,
                    background: 'rgba(6,182,212,0.12)', border: '1px solid rgba(6,182,212,0.25)', color: '#22D3EE',
                  }}>
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <LeadCaptureForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
