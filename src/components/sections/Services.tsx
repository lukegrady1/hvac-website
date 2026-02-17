import { motion, type Variants } from 'framer-motion'
import { Zap, Wind, Flame, Droplets, Thermometer, ScanSearch, ArrowRight } from 'lucide-react'
import { SERVICES } from '../../lib/constants'

const ICONS = { Zap, Wind, Flame, Droplets, Thermometer, ScanSearch } as const
type IconKey = keyof typeof ICONS

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}
const card: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.48 } },
}

export function Services() {
  return (
    <section id="services" style={{ background: '#F8FAFC', padding: '88px 0' }}>
      <div className="w-full px-5 sm:px-8 lg:px-16 xl:px-20">

        {/* Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: 56 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span style={{
            display: 'inline-block', padding: '4px 14px', borderRadius: 9999,
            background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.22)',
            color: '#06B6D4', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', marginBottom: 14,
          }}>
            What We Do
          </span>
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 900,
            fontSize: 'clamp(1.9rem, 4vw, 2.9rem)',
            color: '#0F172A', lineHeight: 1.1, marginBottom: 12,
          }}>
            Our Services
          </h2>
          <p style={{ color: '#64748B', fontSize: 15, maxWidth: 520, margin: '0 auto', lineHeight: 1.65 }}>
            From burst pipes at 2am to full system installations — we handle it all with the same commitment to quality.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SERVICES.map(svc => {
            const Icon = ICONS[svc.icon as IconKey]
            const isFan = svc.micro === 'fan'
            const isDrop = svc.micro === 'drop'

            return (
              <motion.div
                key={svc.id}
                variants={card}
                className={isDrop ? 'card-hover-drop' : isFan ? 'card-hover-fan' : ''}
                style={{
                  background: 'white',
                  borderRadius: 16,
                  padding: '28px 24px',
                  border: `1.5px solid ${svc.borderColor}`,
                  cursor: 'default',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                whileHover={{
                  y: -5,
                  boxShadow: `0 16px 48px rgba(0,0,0,0.1), 0 0 0 2px ${svc.iconColor}55`,
                }}
                transition={{ duration: 0.22 }}
              >
                {/* Background accent on hover — via CSS is fine since it's on a non-motion child */}
                <div style={{
                  width: 52, height: 52, borderRadius: 13,
                  background: svc.bgColor,
                  border: `1px solid ${svc.borderColor}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 18,
                }}>
                  <Icon
                    size={24}
                    color={svc.iconColor}
                    className={isFan ? 'icon-fan' : isDrop ? 'icon-drop' : ''}
                  />
                </div>

                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 17, color: '#0F172A', marginBottom: 8 }}>
                  {svc.title}
                </h3>
                <p style={{ color: '#64748B', fontSize: 13.5, lineHeight: 1.6, marginBottom: 16 }}>
                  {svc.description}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: svc.iconColor, fontSize: 12, fontWeight: 700 }}>
                  Learn More <ArrowRight size={12} />
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          style={{ textAlign: 'center', marginTop: 48 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p style={{ color: '#94A3B8', fontSize: 13, marginBottom: 14 }}>
            Don't see your issue?
          </p>
          <motion.a
            href="tel:4132624200"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 28px', borderRadius: 9999,
              background: 'linear-gradient(135deg, #0F172A, #1E293B)',
              color: 'white', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 14,
              boxShadow: '0 4px 16px rgba(15,23,42,0.18)',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Call Keith Directly
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
