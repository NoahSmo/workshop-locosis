import { getPayload } from 'payload'
import config from '@payload-config'
import { cache } from 'react'

export const getPayloadClient = cache(async () => getPayload({ config }))

export const getSettings = cache(async () => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
})

/** Réalisations publiées, dans l'ordre choisi dans l'admin. */
export const getProjects = cache(async () => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'projects', where: { published: { equals: true } }, sort: 'order', limit: 500, depth: 1 })
  return res.docs
})

export const getProject = cache(async (slug: string) => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'projects', where: { slug: { equals: slug }, published: { equals: true } }, limit: 1, depth: 2 })
  return res.docs[0] ?? null
})

/** Costumes publiés au catalogue ; vide tant que la location n'est pas activée dans l'admin. */
export const getCostumes = cache(async () => {
  if (!(await getSettings()).catalogueEnabled) return []
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'costume-items', where: { published: { equals: true } }, limit: 500, depth: 1 })
  return res.docs
})

export const getCostume = cache(async (slug: string) => {
  if (!(await getSettings()).catalogueEnabled) return null
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'costume-items', where: { slug: { equals: slug }, published: { equals: true } }, limit: 1, depth: 1 })
  return res.docs[0] ?? null
})
