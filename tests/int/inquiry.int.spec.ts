import { describe, expect, it } from 'vitest'
import { inquirySchema } from '@/lib/inquirySchema'
import { clientIp, rateLimit } from '@/lib/rateLimit'

const valid = { name: 'Camille', email: 'camille@example.test', type: 'commande', subject: 'Robe', description: 'Une robe de bal pour un mariage.' }

describe('demande', () => {
  it.each(['2027-02-30', '31/12/2027', 'demain', '99999-01-01'])('refuse la date « %s »', (deadline) => {
    expect(inquirySchema.safeParse({ ...valid, deadline }).success).toBe(false)
  })

  it.each(['', '2027-06-12'])('accepte la date « %s »', (deadline) => {
    expect(inquirySchema.safeParse({ ...valid, deadline }).success).toBe(true)
  })
})

describe('limite de demandes', () => {
  const rule = { max: 2, windowMs: 1000 }

  it('bloque au-delà du maximum, puis laisse repasser', () => {
    expect([0, 1, 2].map((t) => rateLimit('a', rule, t))).toEqual([true, true, false])
    expect(rateLimit('b', rule, 2)).toBe(true)
    expect(rateLimit('a', rule, 1500)).toBe(true)
  })

  it("ne croit pas l'adresse envoyée par le visiteur", () => {
    expect(clientIp(new Headers({ 'x-real-ip': '9.9.9.9', 'x-forwarded-for': '1.1.1.1, 9.9.9.9' }))).toBe('9.9.9.9')
    expect(clientIp(new Headers({ 'x-forwarded-for': '1.1.1.1, 9.9.9.9' }))).toBe('9.9.9.9')
  })
})
