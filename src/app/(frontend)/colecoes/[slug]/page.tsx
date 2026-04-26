import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getCollectionBySlug, getProducts } from '@/lib/payload'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import { ProductGrid } from '@/components/catalog/ProductGrid'
import type { ProductStatus } from '@/lib/utils'

interface CollectionPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params
  const col = await getCollectionBySlug(slug)
  if (!col) return { title: 'Coleção não encontrada' }
  return {
    title: col.name,
    description: col.description || `Explore a coleção ${col.name} da PetitCrochet.`,
  }
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params
  const collection = await getCollectionBySlug(slug).catch(() => null)
  if (!collection) notFound()

  let products: any[] = []
  try {
    const result = await getProducts({ collection: slug, limit: 20 })
    products = result.docs
  } catch { /* noop */ }

  const formatted = products.map((p) => ({
    id: String(p.id),
    slug: p.slug,
    name: p.name,
    shortDescription: p.shortDescription || '',
    status: p.status as ProductStatus,
    collection: p.collection ? { name: p.collection.name } : null,
    category: p.category ? { name: p.category.name } : null,
    images: p.images?.map((img: any) => ({
      image: { url: img.image?.url || '', alt: img.image?.alt || p.name },
    })),
  }))

  return (
    <div className="min-h-screen bg-brand-ivory pt-20 md:pt-24">
      {/* Hero da coleção */}
      <div className="relative h-[50vh] min-h-[320px] bg-primary overflow-hidden">
        {collection.coverImage?.url && (
          <Image
            src={collection.coverImage.url}
            alt={collection.name}
            fill
            className="object-cover opacity-40"
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
        <div className="relative h-full flex flex-col justify-end max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <AnimatedSection>
            {collection.season && (
              <span className="label-small text-brand-sand/50 mb-2 block">{collection.season}</span>
            )}
            <h1 className="heading-display text-display-lg md:text-display-xl text-brand-cream">
              {collection.name}
            </h1>
            {collection.description && (
              <p className="text-brand-sand/70 mt-3 max-w-lg">{collection.description}</p>
            )}
          </AnimatedSection>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <AnimatedSection className="mb-8">
          <Link
            href="/colecoes"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Todas as coleções
          </Link>
          <p className="label-small text-brand-taupe mb-1">
            {products.length} {products.length === 1 ? 'peça' : 'peças'}
          </p>
          <h2 className="heading-display text-display-xs text-primary">
            Peças da coleção {collection.name}
          </h2>
        </AnimatedSection>

        <ProductGrid products={formatted} columns={4} />
      </div>
    </div>
  )
}
