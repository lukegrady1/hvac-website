import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { FAQS, BUSINESS } from '../../lib/constants'

function FAQItem({ q, a, open, onToggle, index }: {
  q: string; a: string; open: boolean; onToggle: () => void; index: number
}) {
  return (
    <motion.div
      style={{
        borderRadius: 14,
        border: '1.5px solid',
        borderColor: open ? '#06B6D4' : '#E2E8F0',
        background: 'white',
        overflow: 'hidden',
        transition: 'border-color 0.2s',
        boxShadow: open ? '0 4px 24px rgba(6,182,212,0.08)' : 'none',
      }}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.07, duration: 0.45 }}
    >
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 16, padding: '18px 20px',
          cursor: 'pointer', textAlign: 'left',
          background: open ? 'rgba(6,182,212,0.03)' : 'white',
          transition: 'background 0.2s',
        }}
      >
        <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 15, color: '#0F172A', lineHeight: 1.3 }}>
          {q}
        </span>
        <div style={{
          width: 30, height: 30, borderRadius: '50%', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: open ? 'linear-gradient(135deg, #06B6D4, #0891B2)' : 'rgba(6,182,212,0.1)',
          color: open ? 'white' : '#06B6D4',
          transition: 'background 0.2s, color 0.2s',
        }}>
          {open ? <Minus size={13} /> : <Plus size={13} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 20px 18px', borderTop: '1px solid #F1F5F9' }}>
              <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.7, paddingTop: 14 }}>
                {a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" style={{ background: 'white', padding: '88px 0' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 20px' }}>
        <motion.div
          style={{ textAlign: 'center', marginBottom: 48 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span style={{
            display: 'inline-block', padding: '4px 14px', borderRadius: 9999,
            background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.22)',
            color: '#8B5CF6', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', marginBottom: 14,
          }}>
            Common Questions
          </span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(1.9rem, 4vw, 2.9rem)', color: '#0F172A', marginBottom: 10 }}>
            Frequently Asked Questions
          </h2>
          <p style={{ color: '#64748B', fontSize: 15, lineHeight: 1.6 }}>
            Straight answers to what people ask before calling.
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {FAQS.map((faq, i) => (
            <FAQItem
              key={faq.q}
              q={faq.q}
              a={faq.a}
              open={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
              index={i}
            />
          ))}
        </div>

        <motion.div
          style={{
            marginTop: 40, textAlign: 'center', padding: '28px 24px', borderRadius: 16,
            background: 'linear-gradient(135deg, rgba(6,182,212,0.05), rgba(249,115,22,0.03))',
            border: '1.5px solid rgba(6,182,212,0.14)',
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 17, color: '#0F172A', marginBottom: 6 }}>
            Still have questions?
          </p>
          <p style={{ color: '#64748B', fontSize: 13, marginBottom: 18 }}>
            Keith answers every call personally.
          </p>
          <motion.a
            href={BUSINESS.phoneHref}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 28px', borderRadius: 9999,
              background: 'linear-gradient(135deg, #F97316, #EA580C)',
              color: 'white', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 14,
              boxShadow: '0 4px 16px rgba(249,115,22,0.32)',
            }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            {BUSINESS.phone}
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
