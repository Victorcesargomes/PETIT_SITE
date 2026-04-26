import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { ProductGrid } from '@/components/catalog/ProductGrid'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'
import { getFeaturedProducts } from '@/lib/payload'
import type { ProductStatus } from '@/lib/utils'

export async function FeaturedProducts() {
  let products: any[] = []

  try {
    const result = await getFeaturedProducts()
    products = result.docs
  } catch {
    // Fallback to empty — shows placeholder state
  }

  // Transform to ProductGrid-compatible format
  const formattedProducts = products.map((p) => ({
    id: String(p.id),
    slug: p.slug,
    name: p.name,
    shortDescription: p.shortDescription || '',
    status: p.status as ProductStatus,
    collection: p.collection ? { name: p.collection.name } : null,
    category: p.category ? { name: p.category.name } : null,
    images: p.images?.map((img: any) => ({
      image: {
        url: img.image?.url || '',
        alt: img.image?.alt || p.name,
      },
    })),
  }))

  return (
    <section className="section-y section-padding bg-brand-ivory">
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <AnimatedSection className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="label-small text-brand-taupe">Catálogo</span>
            <h2 className="heading-display text-display-md text-primary mt-2">
              Peças em Destaque
            </h2>
            <p className="text-muted-foreground mt-3 max-w-sm">
              Uma seleção cuidadosa das nossas criações mais icônicas.
            </p>
          </div>
          <Button variant="brand-outline" asChild>
            <Link href="/catalogo">
              Ver catálogo completo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </AnimatedSection>

        {/* Grid */}
        {formattedProducts.length > 0 ? (
          <ProductGrid products={formattedProducts} columns={3} />
        ) : (
          // Demo cards when no products in DB yet
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {demoProducts.map((product) => (
              <div key={product.id} className="card-product group">
                <div className="aspect-[3/4] bg-gradient-warm relative overflow-hidden flex items-center justify-center">
                  <Image src="/images/logo.png" alt="PetitCrochet" width={120} height={120} className="w-24 h-24 object-contain opacity-30" />
                  <div className="absolute top-3 left-3">
                    <span className="badge-available">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-navy" />
                      Disponível
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="label-small mb-2">{product.collection}</p>
                  <h3 className="font-serif text-base font-medium">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1.5">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

// Demo data for initial display
const demoProducts = [
  {
    id: '1',
    name: 'Top Aura',
    collection: 'Coleção Essência',
    description: 'Top cropped em crochê fino com detalhes na alça. Exclusivo e delicado.',
  },
  {
    id: '2',
    name: 'Vestido Essência',
    collection: 'Coleção Essência',
    description: 'Vestido midi em crochê aberto, acabamento impecável. Fluido e elegante.',
  },
  {
    id: '3',
    name: 'Cropped Lua',
    collection: 'Coleção Brisa',
    description: 'Cropped curto em ponto rendado. Leveza e sofisticação em uma só peça.',
  },
]
