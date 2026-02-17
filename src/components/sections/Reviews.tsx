import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { REVIEWS, BUSINESS } from '../../lib/constants'

function ReviewCard({ r }: { r: typeof REVIEWS[number] }) {
  return (
    <div style={{
      flexShrink: 0,
      width: 300,
      background: 'white',
      borderRadius: 16,
      padding: '22px 22px 18px',
      border: '1.5px solid #E2E8F0',
      margin: '0 10px',
      boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
    }}>
      <Quote size={20} color="#E2E8F0" fill="#E2E8F0" style={{ marginBottom: 10 }} />
      <div style={{ display: 'flex', gap: 2, marginBottom: 10 }}>
        {[...Array(r.rating)].map((_, i) => (
          <Star key={i} size={13} color="#FBBF24" fill="#FBBF24" />
        ))}
      </div>
      <p style={{ color: '#475569', fontSize: 13.5, lineHeight: 1.65, marginBottom: 16 }}>
        "{r.text}"
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg, #06B6D4, #0891B2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 13, color: 'white',
          flexShrink: 0,
        }}>
          {r.name[0]}
        </div>
        <div>
          <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 13, color: '#0F172A' }}>
            {r.name}
          </div>
          <div style={{ fontSize: 11, color: '#94A3B8' }}>
            {r.location} · {r.date}
          </div>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, color: '#CBD5E1' }}>Google</div>
      </div>
    </div>
  )
}

export function Reviews() {
  const doubled = [...REVIEWS, ...REVIEWS]

  return (
    <section id="reviews" style={{ background: '#F1F5F9', padding: '88px 0', overflow: 'hidden' }}>
      {/* Header */}
      <div className="w-full px-5 sm:px-8 lg:px-16 xl:px-20" style={{ marginBottom: 48 }}>
        <motion.div
          style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span style={{
            display: 'inline-block', padding: '4px 14px', borderRadius: 9999,
            background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.22)',
            color: '#F59E0B', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
            textTransform: 'uppercase', marginBottom: 14,
          }}>
            Real Reviews
          </span>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(1.9rem, 4vw, 2.9rem)', color: '#0F172A', marginBottom: 12 }}>
            What Your Neighbors Are Saying
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 6 }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} color="#FBBF24" fill="#FBBF24" />
            ))}
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 20, color: '#0F172A', marginLeft: 6 }}>
              {BUSINESS.rating}
            </span>
            <span style={{ color: '#94A3B8', fontSize: 13, marginLeft: 4 }}>
              ({BUSINESS.reviewCount} Google Reviews)
            </span>
          </div>
          <p style={{ color: '#94A3B8', fontSize: 12 }}>Hover to pause · All reviews verified on Google</p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div style={{ position: 'relative' }}>
        {/* Fade edges */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, zIndex: 2, pointerEvents: 'none', background: 'linear-gradient(to right, #F1F5F9, transparent)' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, zIndex: 2, pointerEvents: 'none', background: 'linear-gradient(to left, #F1F5F9, transparent)' }} />

        <div style={{ overflow: 'hidden' }}>
          <div className="marquee-track" style={{ display: 'flex', paddingBottom: 8 }}>
            {doubled.map((r, i) => (
              <ReviewCard key={`${r.name}-${i}`} r={r} />
            ))}
          </div>
        </div>
      </div>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: BUSINESS.name,
        telephone: BUSINESS.phone,
        email: BUSINESS.email,
        address: { '@type': 'PostalAddress', addressLocality: BUSINESS.city, addressRegion: BUSINESS.state, postalCode: BUSINESS.zip, addressCountry: 'US' },
        aggregateRating: { '@type': 'AggregateRating', ratingValue: BUSINESS.rating, reviewCount: BUSINESS.reviewCount },
        openingHours: 'Mo-Su 00:00-23:59',
      })}} />
    </section>
  )
}
