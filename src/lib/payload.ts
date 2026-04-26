import config from '@payload-config'
import { getPayload } from 'payload'
import type { Where } from 'payload'

export async function getPayloadClient() {
  return await getPayload({ config })
}

// ===== Products =====
export async function getProducts({
  page = 1,
  limit = 12,
  category,
  collection,
  status,
  featured,
  search,
}: {
  page?: number
  limit?: number
  category?: string
  collection?: string
  status?: string
  featured?: boolean
  search?: string
} = {}) {
  const payload = await getPayloadClient()

  const where: Where = { active: { equals: true } }

  if (category) where['category.slug'] = { equals: category }
  if (collection) where['collection.slug'] = { equals: collection }
  if (status) where.status = { equals: status }
  if (featured !== undefined) where.featured = { equals: featured }
  if (search) where.name = { like: search }

  return payload.find({
    collection: 'products',
    where,
    page,
    limit,
    sort: 'displayOrder',
    depth: 2,
  })
}

export async function getProductBySlug(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug }, active: { equals: true } },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] ?? null
}

export async function getFeaturedProducts() {
  return getProducts({ featured: true, limit: 6 })
}

// ===== Collections =====
export async function getCollections({ active = true }: { active?: boolean } = {}) {
  const payload = await getPayloadClient()
  return payload.find({
    collection: 'collections',
    where: active ? { active: { equals: true } } : {},
    sort: 'displayOrder',
    depth: 1,
  })
}

export async function getCollectionBySlug(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'collections',
    where: { slug: { equals: slug }, active: { equals: true } },
    limit: 1,
    depth: 2,
  })
  return result.docs[0] ?? null
}

// ===== Categories =====
export async function getCategories() {
  const payload = await getPayloadClient()
  return payload.find({
    collection: 'categories',
    limit: 100,
    depth: 0,
  })
}

// ===== Testimonials =====
export async function getTestimonials() {
  const payload = await getPayloadClient()
  return payload.find({
    collection: 'testimonials',
    where: {
      _status: { equals: 'published' },
    },
    sort: 'order',
    limit: 50,
    depth: 1,
  })
}

// ===== Site Settings =====
export async function getSiteSettings() {
  const payload = await getPayloadClient()
  return payload.findGlobal({
    slug: 'site-settings',
    depth: 2,
  })
}

// ===== Custom Orders =====
export async function createCustomOrder(data: {
  clientName: string
  whatsapp: string
  email: string
  productInterest: string
  size?: string
  color?: string
  customizations?: string
  observations?: string
  desiredDeadline?: string
  cep?: string
  address?: string
  addressNumber?: string
  addressComplement?: string
  neighborhood?: string
  city?: string
  state?: string
  source?: string
}) {
  const payload = await getPayloadClient()
  return payload.create({
    collection: 'custom-orders',
    data: {
      ...data,
      status: 'new',
      source: data.source || 'website',
    },
  })
}

// ===== Contacts =====
export async function createContact(data: {
  name: string
  email: string
  whatsapp?: string
  subject: string
  message: string
  source?: string
}) {
  const payload = await getPayloadClient()
  return payload.create({
    collection: 'contacts',
    data: {
      ...data,
      source: data.source || 'contact_form',
    },
  })
}
