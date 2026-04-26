import { getProducts } from '@/lib/payload'
import { ProductGrid } from '@/components/catalog/ProductGrid'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import type { ProductStatus } from '@/lib/utils'

interface RelatedProductsProps {
  categorySlug?: string
  excludeSlug: string
}

export async function RelatedProducts({ categorySlug, excludeSlug }: RelatedProductsProps) {
  if (!categorySlug) return null

  let products: any[] = []

  try {
    const result = await getProducts({ category: categorySlug, limit: 4 })
    products = result.docs.filter((p: any) => p.slug !== excludeSlug).slice(0, 4)
  } catch {
    return null
  }

  if (products.length === 0) return null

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
    <section className="section-y section-padding bg-brand-cream border-t border-brand-sand/50">
      <div className="max-w-screen-xl mx-auto">
        <AnimatedSection className="mb-10">
          <span className="label-small text-brand-taupe">Da mesma coleção</span>
          <h2 className="heading-display text-display-xs text-primary mt-2">Você também pode gostar</h2>
        </AnimatedSection>
        <ProductGrid products={formatted} columns={4} />
      </div>
    </section>
  )
}
