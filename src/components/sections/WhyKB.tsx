import { motion, type Variants } from 'framer-motion'
import { CheckCircle2, DollarSign, Shield, Heart, Award } from 'lucide-react'
import { BUSINESS } from '../../lib/constants'

const REASONS = [
  { icon: DollarSign, title: 'Upfront Pricing', desc: 'You approve the price before we start. No invoices that surprise you after the job.', color: '#10B981' },
  { icon: Shield, title: 'No Hidden Fees', desc: 'The quote you get is the price you pay. Transparency is our policy, not fine print.', color: '#06B6D4' },
  { icon: Heart, title: 'Respectful of Your Home', desc: 'Shoe covers worn always. Work area cleaned before we leave. Your home is treated like ours.', color: '#F97316' },
  { icon: Award, title: "Keith's Personal Guarantee", desc: "Not satisfied? Keith answers his own phone and makes it right. No call centers.", color: '#8B5CF6' },
]

const listAnim: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const listItem: Variants = {
  hidden: { opacity: 0, x: -18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45 } },
}

export function WhyKB() {
  return (
    <section id="about" style={{ background: 'white', padding: '88px 0' }}>
      <div style={{ width: '100%', padding: '0 clamp(28px, 5vw, 80px)' }}>
        <div className="grid lg:grid-cols-2" style={{ gap: 'clamp(40px, 6vw, 96px)', alignItems: 'center' }}>

          {/* LEFT: Keith card */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            style={{ position: 'relative', paddingLeft: 20, paddingBottom: 16 }}
          >
            {/* Main card */}
            <div style={{
              borderRadius: 24,
              overflow: 'hidden',
              background: 'linear-gradient(145deg, #0B1120, #0F172A)',
              aspectRatio: '4/5',
              maxHeight: 540,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              padding: 40,
              textAlign: 'center',
              position: 'relative',
            }}>
              {/* Grid texture */}
              <div style={{
                position: 'absolute', inset: 0, opacity: 0.04,
                backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }} />
              {/* Glow */}
              <div style={{
                position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)',
                width: 200, height: 200, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(6,182,212,0.18), transparent 70%)',
              }} />

              {/* Avatar */}
              <div style={{
                width: 100, height: 100, borderRadius: '50%',
                background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 36, color: 'white',
                marginBottom: 20, position: 'relative',
                border: '3px solid rgba(6,182,212,0.35)',
                boxShadow: '0 0 32px rgba(6,182,212,0.25)',
              }}>
                K
              </div>

              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 24, color: 'white', marginBottom: 4, position: 'relative' }}>
                Keith Bilton
              </h3>
              <p style={{ color: '#94A3B8', fontSize: 13, marginBottom: 16, position: 'relative' }}>
                Owner &amp; Master Technician
              </p>
              <div style={{ display: 'flex', gap: 2, marginBottom: 20, position: 'relative' }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: '#FBBF24', fontSize: 16 }}>★</span>
                ))}
                <span style={{ color: '#64748B', fontSize: 12, marginLeft: 6 }}>
                  {BUSINESS.rating} ({BUSINESS.reviewCount} reviews)
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6, position: 'relative' }}>
                {[`Since ${BUSINESS.founded}`, `${BUSINESS.yearsExp} Yrs Exp`, BUSINESS.license, 'EPA Certified'].map(t => (
                  <span key={t} style={{
                    padding: '4px 10px', borderRadius: 9999, fontSize: 10, fontWeight: 700,
                    background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.25)', color: '#22D3EE',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              style={{
                position: 'absolute', top: 28, right: -16,
                background: 'white', borderRadius: 14, padding: '10px 16px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                transform: 'rotate(2deg)',
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div style={{ color: '#94A3B8', fontSize: 10, fontWeight: 600 }}>Avg Response</div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 22, color: '#0F172A' }}>
                &lt; 2hr
              </div>
            </motion.div>

            <motion.div
              style={{
                position: 'absolute', bottom: 40, left: -16,
                borderRadius: 14, padding: '10px 16px',
                background: 'linear-gradient(135deg, #10B981, #059669)',
                boxShadow: '0 8px 24px rgba(16,185,129,0.3)',
                transform: 'rotate(-2deg)',
              }}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: 600 }}>Satisfaction</div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 22, color: 'white' }}>
                100%
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: Text + reasons */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <span style={{
                display: 'inline-block', padding: '4px 14px', borderRadius: 9999,
                background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.22)',
                color: '#F97316', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
                textTransform: 'uppercase', marginBottom: 16,
              }}>
                The KB Difference
              </span>
              <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: '#0F172A', lineHeight: 1.05, marginBottom: 4, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Meet Keith.
              </h2>
              <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, color: '#06B6D4', lineHeight: 1.05, marginBottom: 20, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Not a Franchise.
              </h2>
              <p style={{ color: '#64748B', fontSize: 15, lineHeight: 1.7, marginBottom: 32, maxWidth: 500 }}>
                You won't reach a call center when something goes wrong. You'll reach Keith — the same person who shows up, signs the permit, and guarantees every job with his name. Over {BUSINESS.yearsExp} years serving {BUSINESS.city} families, zero corporate layers.
              </p>
            </motion.div>

            <motion.div
              style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              variants={listAnim}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {REASONS.map(r => {
                const Icon = r.icon
                return (
                  <motion.div
                    key={r.title}
                    variants={listItem}
                    style={{
                      display: 'flex', alignItems: 'flex-start', gap: 14,
                      padding: '16px 18px', borderRadius: 14,
                      background: '#F8FAFC', border: '1.5px solid #F1F5F9',
                    }}
                  >
                    <div style={{
                      width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                      background: `${r.color}12`, border: `1px solid ${r.color}28`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      marginTop: 1,
                    }}>
                      <Icon size={16} color={r.color} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                        <CheckCircle2 size={13} color={r.color} />
                        <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 14, color: '#0F172A' }}>
                          {r.title}
                        </span>
                      </div>
                      <p style={{ color: '#64748B', fontSize: 13, lineHeight: 1.55 }}>{r.desc}</p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
