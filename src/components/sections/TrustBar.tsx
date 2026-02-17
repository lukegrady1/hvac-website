import { motion } from 'framer-motion'
import { ShieldCheck, Star, Award } from 'lucide-react'
import { BRANDS } from '../../lib/constants'

const BADGES = [
  { icon: ShieldCheck, label: 'Licensed & Insured', sub: 'TX Lic. #M-39271', color: '#10B981' },
  { icon: Star, label: '4.9★ Google Rated', sub: '247 verified reviews', color: '#F59E0B' },
  { icon: Award, label: 'BBB Accredited', sub: 'A+ Rating', color: '#3B82F6' },
]

export function TrustBar() {
  return (
    <section style={{ background: 'white', borderBottom: '1px solid #F1F5F9', padding: '48px 0 40px' }}>
      <div className="w-full px-5 sm:px-8 lg:px-16 xl:px-20">

        <motion.p
          style={{ textAlign: 'center', fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', color: '#94A3B8', textTransform: 'uppercase', marginBottom: 32 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Authorized Service Partner · Top Brands
        </motion.p>

        {/* Brand logos */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '12px 24px', marginBottom: 40 }}>
          {BRANDS.map((brand, i) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ scale: 1.05 }}
            >
              <div
                style={{
                  padding: '8px 20px', borderRadius: 10,
                  border: '1.5px solid #E2E8F0',
                  background: '#FAFAFA',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 700, fontSize: 14,
                  color: '#94A3B8',
                  transition: 'all 0.2s',
                  cursor: 'default',
                  whiteSpace: 'nowrap' as const,
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = '#0F172A'
                  el.style.borderColor = '#CBD5E1'
                  el.style.background = 'white'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.color = '#94A3B8'
                  el.style.borderColor = '#E2E8F0'
                  el.style.background = '#FAFAFA'
                }}
              >
                {brand}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
          {BADGES.map((badge, i) => {
            const Icon = badge.icon
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 18px', borderRadius: 12,
                  border: `1.5px solid ${badge.color}28`,
                  background: `${badge.color}08`,
                }}
              >
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: badge.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={15} color="white" />
                </div>
                <div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 13, color: badge.color }}>
                    {badge.label}
                  </div>
                  <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 1 }}>{badge.sub}</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
