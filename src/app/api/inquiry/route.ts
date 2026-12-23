import { getPayload } from 'payload'
import config from '@payload-config'
import { NextResponse } from 'next/server'
import sharp from 'sharp'
import { inquirySchema } from '@/lib/inquirySchema'
import { getCostume } from '@/lib/data'
import { ATTEMPTS, clientIp, rateLimit, SUBMISSIONS } from '@/lib/rateLimit'
import { SITE_URL } from '@/lib/site'

const MAX_FILES = 3
const MAX_BYTES = 5 * 1024 * 1024

const FORMATS: Record<string, string> = { jpeg: 'jpg', png: 'png', webp: 'webp', gif: 'gif' }

const fail = (status: number, body: { error?: string; errors?: Record<string, string[] | undefined> }) => NextResponse.json({ ok: false, ...body }, { status })
const tooMany = () => fail(429, { error: 'Trop de demandes envoyées. Réessayez dans une heure.' })

/** Lit les images avant tout enregistrement ; null si l'une n'en est pas une (l'extension et le type annoncés ne prouvent rien). */
async function readImages(files: File[]) {
  try {
    return await Promise.all(files.map(async (f) => {
      const data = Buffer.from(await f.arrayBuffer())
      const { format } = await sharp(data).metadata()
      if (!format || !FORMATS[format]) throw new Error(`Format refusé : ${format}`)
      return { data, mimetype: `image/${format}`, name: `demande-${crypto.randomUUID()}.${FORMATS[format]}`, size: data.length }
    }))
  } catch {
    return null
  }
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

export async function POST(req: Request) {
  const ip = clientIp(req.headers)
  if (!rateLimit(`essai:${ip}`, ATTEMPTS)) return tooMany()

  const form = await req.formData().catch(() => null)
  if (!form) return fail(400, { error: "La demande est arrivée incomplète. Renvoyez-la." })
  const parsed = inquirySchema.safeParse(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === 'string')))
  if (!parsed.success) {
    // Honeypot rempli → on répond OK sans rien faire.
    if (form.get('website')) return NextResponse.json({ ok: true })
    return fail(400, { errors: parsed.error.flatten().fieldErrors })
  }
  const d = parsed.data

  const files = form.getAll('references').filter((f): f is File => f instanceof File && f.size > 0)
  if (files.length > MAX_FILES || files.some((f) => f.size > MAX_BYTES)) return fail(400, { errors: { references: ['3 images maximum, 5 Mo chacune'] } })
  const images = await readImages(files)
  if (!images) return fail(400, { errors: { references: ['Images JPEG, PNG, WebP ou GIF uniquement'] } })

  const costume = d.type === 'location' && d.costume ? await getCostume(d.costume) : null
  if (d.type === 'location' && d.costume && !costume) return fail(400, { errors: { costume: ["Ce costume n'est plus au catalogue"] } })

  // Compté ici seulement : une erreur de saisie ne prive personne d'envoyer sa demande.
  if (!rateLimit(`demande:${ip}`, SUBMISSIONS)) return tooMany()

  const payload = await getPayload({ config })

  // Client : retrouvé par email, sinon créé.
  const email = d.email.toLowerCase()
  const existing = await payload.find({ collection: 'clients', where: { email: { equals: email } }, limit: 1 })
  const client =
    existing.docs[0] ??
    (await payload.create({ collection: 'clients', data: { name: d.name, email, phone: d.phone || undefined } }))

  const refIds: number[] = []
  for (const file of images) {
    const doc = await payload.create({ collection: 'inquiry-files', data: { alt: `Inspiration — ${d.name}` }, file })
    refIds.push(doc.id)
  }

  await payload.create({
    collection: 'inquiries',
    data: {
      client: client.id,
      clientEmail: email,
      type: d.type,
      costume: costume?.id,
      subject: d.subject,
      description: d.description,
      deadline: d.deadline ? new Date(d.deadline).toISOString() : undefined,
      budget: d.budget || undefined,
      references: refIds,
      status: 'new',
    },
  })

  // Emails : un échec d'envoi ne doit pas perdre la demande.
  const about = costume ? `<p>Costume : <a href="${SITE_URL}/catalogue/${costume.slug}">${esc(costume.name)}</a></p>` : ''
  try {
    await payload.sendEmail({
      to: process.env.NOTIFY_EMAIL,
      replyTo: email,
      subject: `Nouvelle demande : ${d.subject}`,
      html: `<p><b>${esc(d.name)}</b> (${esc(email)}) — ${esc(d.type)}</p>${about}<p>${esc(d.description).replace(/\n/g, '<br>')}</p><p><a href="${SITE_URL}/admin/collections/inquiries">Ouvrir dans le CRM</a></p>`,
    })
    await payload.sendEmail({
      to: email,
      subject: 'Votre demande est bien reçue, Atelier Locosis',
      html: `<p>Bonjour ${esc(d.name)},</p><p>J'ai bien reçu votre demande « ${esc(d.subject)} ». Je vous réponds sous quelques jours.</p>${about}<p>— Atelier Locosis</p>`,
    })
  } catch (e) {
    payload.logger.error({ err: e }, 'Envoi email demande échoué')
  }

  return NextResponse.json({ ok: true })
}
