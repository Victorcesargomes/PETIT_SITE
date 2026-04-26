import { ProductCard } from './ProductCard'
import { StaggerContainer, StaggerItem } from '@/components/common/AnimatedSection'
import type { ProductStatus } from '@/lib/utils'

interface Product {
  id: string
  slug: string
  name: string
  shortDescription: string
  status: ProductStatus
  collection?: { name: string } | null
  category?: { name: string } | null
  images?: Array<{ image: { url: string; alt?: string } }>
}

interface ProductGridProps {
  products: Product[]
  columns?: 2 | 3 | 4
}

const colsClass = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-4',
}

export function ProductGrid({ products, columns = 3 }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span className="font-display text-6xl text-brand-sand/50 italic mb-4">~</span>
        <p className="font-serif text-lg text-muted-foreground">Nenhum produto encontrado</p>
        <p className="text-sm text-muted-foreground/60 mt-1">
          Tente ajustar os filtros ou volte em breve.
        </p>
      </div>
    )
  }

  return (
    <StaggerContainer className={`grid ${colsClass[columns]} gap-5 md:gap-6 lg:gap-7`}>
      {products.map((product) => {
        const firstImage = product.images?.[0]
        return (
          <StaggerItem key={product.id}>
            <ProductCard
              slug={product.slug}
              name={product.name}
              shortDescription={product.shortDescription}
              status={product.status}
              collectionName={product.collection?.name}
              categoryName={product.category?.name}
              imageUrl={firstImage?.image?.url}
              imageAlt={firstImage?.image?.alt || product.name}
            />
          </StaggerItem>
        )
      })}
    </StaggerContainer>
  )
}
