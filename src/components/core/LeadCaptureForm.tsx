import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { User, Phone as PhoneIcon, Wrench, MapPin, Send, CheckCircle } from 'lucide-react'
import { formatPhone } from '../../lib/utils'
import { BUSINESS } from '../../lib/constants'

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  phone: z.string().min(14, 'Enter a valid phone number'),
  issue: z.string().min(1, 'Select an issue type'),
  zip: z.string().regex(/^\d{5}$/, 'Enter a 5-digit zip'),
})
type Fields = z.infer<typeof schema>

const fieldStyle: React.CSSProperties = {
  width: '100%',
  height: 46,
  padding: '0 12px 0 38px',
  borderRadius: 10,
  border: '1.5px solid #E2E8F0',
  background: '#F8FAFC',
  fontSize: 14,
  fontFamily: 'Inter, sans-serif',
  color: '#0F172A',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  appearance: 'none',
}

const errorStyle: React.CSSProperties = {
  color: '#EF4444',
  fontSize: 11,
  marginTop: 3,
  marginLeft: 2,
  fontFamily: 'Inter, sans-serif',
}

interface FieldWrapProps {
  icon: React.ReactNode
  error?: string
  children: React.ReactNode
}

function FieldWrap({ icon, error, children }: FieldWrapProps) {
  return (
    <div>
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)',
          color: '#94A3B8', pointerEvents: 'none', display: 'flex',
        }}>
          {icon}
        </div>
        {children}
      </div>
      {error && <p style={errorStyle}>{error}</p>}
    </div>
  )
}

export function LeadCaptureForm() {
  const [done, setDone] = useState(false)
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<Fields>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r, 700))
    setDone(true)
  }

  if (done) {
    return (
      <motion.div
        style={{
          background: 'white',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 24px 64px rgba(0,0,0,0.22)',
          padding: '40px 32px',
          textAlign: 'center',
        }}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 240, delay: 0.15 }}
          style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'linear-gradient(135deg, #10B981, #34D399)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
          }}
        >
          <CheckCircle size={28} color="white" />
        </motion.div>
        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 22, color: '#0F172A', marginBottom: 8 }}>
          Request Received!
        </h3>
        <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
          Keith will call you back within 15 minutes. For immediate help:
        </p>
        <motion.a
          href={BUSINESS.phoneHref}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '12px 28px', borderRadius: 9999,
            background: 'linear-gradient(135deg, #F97316, #EA580C)',
            color: 'white', fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 15,
            boxShadow: '0 4px 16px rgba(249,115,22,0.4)',
          }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <PhoneIcon size={15} />
          {BUSINESS.phone}
        </motion.a>
      </motion.div>
    )
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: 20,
      overflow: 'hidden',
      boxShadow: '0 24px 64px rgba(0,0,0,0.22)',
    }}>
      {/* Dark header */}
      <div style={{
        background: 'linear-gradient(135deg, #0B1120, #0F172A)',
        padding: '20px 24px 18px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 6 }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
          <span style={{ color: '#10B981', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Available Now
          </span>
        </div>
        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 22, color: 'white', marginBottom: 2 }}>
          Get My Free Quote
        </h3>
        <p style={{ color: '#64748B', fontSize: 12 }}>Same-day response guaranteed</p>
      </div>

      {/* Form body */}
      <form onSubmit={handleSubmit(onSubmit)} style={{ padding: '20px 24px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <FieldWrap icon={<User size={14} />} error={errors.name?.message}>
          <input
            {...register('name')}
            placeholder="Your Name"
            style={fieldStyle}
          />
        </FieldWrap>

        <FieldWrap icon={<PhoneIcon size={14} />} error={errors.phone?.message}>
          <input
            {...register('phone')}
            placeholder="(555) 123-4567"
            type="tel"
            style={fieldStyle}
            onChange={e => {
              const v = formatPhone(e.target.value)
              e.target.value = v
              setValue('phone', v)
            }}
          />
        </FieldWrap>

        <FieldWrap icon={<Wrench size={14} />} error={errors.issue?.message}>
          <select {...register('issue')} defaultValue="" style={fieldStyle}>
            <option value="" disabled>Select Issue Type</option>
            <option value="plumbing">Plumbing</option>
            <option value="ac">Air Conditioning</option>
            <option value="heating">Heating / Furnace</option>
            <option value="water-heater">Water Heater</option>
            <option value="drain">Drain Cleaning</option>
            <option value="emergency">Emergency — Need Help Now</option>
            <option value="other">Other</option>
          </select>
        </FieldWrap>

        <FieldWrap icon={<MapPin size={14} />} error={errors.zip?.message}>
          <input
            {...register('zip')}
            placeholder="Zip Code"
            maxLength={5}
            style={fieldStyle}
          />
        </FieldWrap>

        <motion.button
          type="submit"
          disabled={isSubmitting}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            width: '100%', height: 50,
            borderRadius: 9999,
            background: isSubmitting ? '#CBD5E1' : 'linear-gradient(135deg, #F97316, #EA580C)',
            color: 'white',
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: 15,
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            border: 'none',
            marginTop: 4,
            boxShadow: isSubmitting ? 'none' : '0 4px 18px rgba(249,115,22,0.38)',
            transition: 'background 0.2s, box-shadow 0.2s',
          }}
          whileHover={isSubmitting ? {} : { scale: 1.03 }}
          whileTap={isSubmitting ? {} : { scale: 0.97 }}
        >
          {isSubmitting ? (
            <>
              <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} />
              Sending...
            </>
          ) : (
            <>
              <Send size={15} />
              Get My Free Quote
            </>
          )}
        </motion.button>

        <p style={{ textAlign: 'center', color: '#94A3B8', fontSize: 11, marginTop: 2 }}>
          No spam. No obligation. Keith calls you personally.
        </p>
      </form>
    </div>
  )
}
