import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getProducts, getCategories, getCollections } from '@/lib/payload'
import { ProductGrid } from '@/components/catalog/ProductGrid'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import { ProductCardSkeleton } from '@/components/catalog/ProductCard'
import { CatalogFilters } from '@/components/catalog/CatalogFilters'
import type { ProductStatus } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Catálogo',
  description:
    'Explore o catálogo completo da PetitCrochet. Peças em crochê artesanal disponíveis e sob encomenda.',
}

interface SearchParams {
  category?: string
  collection?: string
  status?: string
  search?: string
  page?: string
}

interface CatalogPageProps {
  searchParams: Promise<SearchParams>
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams
  const page = params.page ? parseInt(params.page) : 1

  let products: any[] = []
  let totalDocs = 0
  let totalPages = 1
  let categories: any[] = []
  let collections: any[] = []

  try {
    const [productsResult, categoriesResult, collectionsResult] = await Promise.all([
      getProducts({
        page,
        limit: 12,
        category: params.category,
        collection: params.collection,
        status: params.status,
        search: params.search,
      }),
      getCategories(),
      getCollections(),
    ])

    products = productsResult.docs
    totalDocs = productsResult.totalDocs
    totalPages = productsResult.totalPages
    categories = categoriesResult.docs
    collections = collectionsResult.docs
  } catch {
    // show empty state
  }

  const formattedProducts = products.map((p) => ({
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
      {/* Page header */}
      <div className="bg-brand-cream border-b border-brand-sand/50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <AnimatedSection>
            <span className="label-small text-brand-taupe">Toda a coleção</span>
            <h1 className="heading-display text-display-lg text-primary mt-2">Catálogo</h1>
            <p className="text-muted-foreground mt-3 max-w-md">
              Peças em crochê artesanal disponíveis para pronta entrega e sob encomenda.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar filters */}
          <aside className="lg:w-56 flex-shrink-0">
            <Suspense fallback={<div className="min-h-[480px] rounded-sm border border-brand-sand bg-brand-cream/40" />}>
              <CatalogFilters
                categories={categories}
                collections={collections}
                currentFilters={params}
              />
            </Suspense>
          </aside>

          {/* Main content */}
          <div className="flex-1">
            {/* Results count */}
            <div className="flex items-center justify-between mb-7">
              <p className="text-sm text-muted-foreground">
                {totalDocs > 0 ? (
                  <>
                    <span className="font-medium text-foreground">{totalDocs}</span>{' '}
                    {totalDocs === 1 ? 'peça encontrada' : 'peças encontradas'}
                  </>
                ) : (
                  'Nenhuma peça encontrada'
                )}
              </p>
            </div>

            <Suspense
              fallback={
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => <ProductCardSkeleton key={i} />)}
                </div>
              }
            >
              <ProductGrid products={formattedProducts} columns={3} />
            </Suspense>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                {[...Array(totalPages)].map((_, i) => {
                  const p = i + 1
                  const isActive = p === page
                  const urlParams = new URLSearchParams({
                    ...params,
                    page: String(p),
                  })
                  return (
                    <a
                      key={p}
                      href={`/catalogo?${urlParams}`}
                      className={`w-9 h-9 flex items-center justify-center text-sm rounded-sm transition-all ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-brand-sand text-muted-foreground hover:border-primary hover:text-primary'
                      }`}
                    >
                      {p}
                    </a>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
