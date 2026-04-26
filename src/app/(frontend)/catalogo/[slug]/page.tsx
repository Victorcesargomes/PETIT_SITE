import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MessageCircle, ArrowLeft, Clock } from 'lucide-react'
import { getProductBySlug, getProducts } from '@/lib/payload'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Button } from '@/components/ui/button'
import { ProductGallery } from '@/components/product/ProductGallery'
import { RelatedProducts } from '@/components/product/RelatedProducts'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { ProductStatus } from '@/lib/utils'

interface ProductPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Produto não encontrado' }

  return {
    title: product.metaTitle || product.name,
    description: product.metaDescription || product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images?.[0]?.image?.url
        ? [{ url: product.images[0].image.url }]
        : [],
    },
  }
}

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999'

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = await getProductBySlug(slug).catch(() => null)

  if (!product) notFound()

  const whatsappMsg = encodeURIComponent(
    `Olá! Tenho interesse no produto "${product.name}" da PetitCrochet. Gostaria de mais informações.`,
  )

  const images =
    product.images?.map((img: any) => ({
      url: img.image?.url || '',
      alt: img.image?.alt || product.name,
    })) || []

  return (
    <div className="min-h-screen bg-brand-ivory pt-20 md:pt-24">
      {/* Breadcrumb */}
      <div className="border-b border-brand-sand/50 bg-brand-cream">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Início
            </Link>
            <span>/</span>
            <Link href="/catalogo" className="hover:text-foreground transition-colors">
              Catálogo
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <AnimatedSection direction="left">
            <ProductGallery images={images} productName={product.name} />
          </AnimatedSection>

          {/* Product info */}
          <AnimatedSection direction="right" delay={0.1}>
            <div className="flex flex-col gap-6">
              {/* Collection / Category */}
              <div className="flex items-center gap-3">
                {product.collection && (
                  <Link
                    href={`/colecoes/${product.collection.slug}`}
                    className="label-small text-brand-taupe hover:text-primary transition-colors"
                  >
                    {product.collection.name}
                  </Link>
                )}
                {product.collection && product.category && (
                  <span className="text-brand-sand">·</span>
                )}
                {product.category && (
                  <span className="label-small text-brand-taupe/70">
                    {product.category.name}
                  </span>
                )}
              </div>

              {/* Name */}
              <div>
                <h1 className="heading-display text-display-sm md:text-display-md text-primary">
                  {product.name}
                </h1>
                {product.sku && (
                  <p className="text-xs text-muted-foreground mt-1">SKU: {product.sku}</p>
                )}
              </div>

              {/* Status */}
              <div className="flex items-center gap-3">
                <StatusBadge status={product.status as ProductStatus} />
                {product.status === 'available' && product.stockQuantity && (
                  <span className="text-xs text-muted-foreground">
                    {product.stockQuantity} unid. disponíveis
                  </span>
                )}
              </div>

              {/* Short description */}
              <p className="text-muted-foreground leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Production time */}
              {product.productionDays && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-brand-sand/20 px-4 py-3 rounded-sm">
                  <Clock className="w-4 h-4 flex-shrink-0" />
                  <span>Prazo de produção: {product.productionDays} dias úteis</span>
                </div>
              )}

              {/* Colors */}
              {product.availableColors && product.availableColors.length > 0 && (
                <div>
                  <p className="label-small mb-2.5">Cores disponíveis</p>
                  <div className="flex flex-wrap gap-2">
                    {product.availableColors.map((c: any) => (
                      <div key={c.colorName} className="flex items-center gap-1.5">
                        {c.colorHex && (
                          <span
                            className="w-4 h-4 rounded-full border border-brand-sand/50 flex-shrink-0"
                            style={{ backgroundColor: c.colorHex }}
                          />
                        )}
                        <span className="text-sm text-muted-foreground">{c.colorName}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.availableSizes && product.availableSizes.length > 0 && (
                <div>
                  <p className="label-small mb-2.5">Tamanhos disponíveis</p>
                  <div className="flex flex-wrap gap-2">
                    {product.availableSizes.map((s: any) => (
                      <span
                        key={s.size}
                        className="px-3 py-1.5 text-xs border border-brand-sand rounded-sm text-foreground"
                      >
                        {s.size}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Materials */}
              {product.materials && product.materials.length > 0 && (
                <div>
                  <p className="label-small mb-2">Materiais</p>
                  <p className="text-sm text-muted-foreground">
                    {product.materials.map((m: any) => m.material).join(', ')}
                  </p>
                </div>
              )}

              {/* Care instructions */}
              {product.careInstructions && (
                <div>
                  <p className="label-small mb-2">Cuidados e lavagem</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.careInstructions}
                  </p>
                </div>
              )}

              {/* Divider */}
              <div className="h-px bg-brand-sand" />

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="brand-primary" size="lg" className="flex-1" asChild>
                  <Link
                    href={`/encomenda?produto=${encodeURIComponent(product.name)}`}
                  >
                    Solicitar Encomenda
                  </Link>
                </Button>
                <Button variant="whatsapp" size="lg" asChild>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </Button>
              </div>

              {/* Back */}
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mt-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Voltar ao catálogo
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* Long description */}
        {product.longDescription && (
          <AnimatedSection delay={0.2} className="mt-14 pt-10 border-t border-brand-sand">
            <div className="max-w-2xl">
              <p className="label-small text-brand-taupe mb-4">Descrição completa</p>
              <div className="prose prose-sm max-w-none
                              prose-headings:font-serif prose-headings:text-primary prose-headings:font-medium
                              prose-p:text-muted-foreground prose-p:leading-relaxed
                              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                              prose-strong:text-foreground prose-strong:font-medium
                              prose-li:text-muted-foreground">
                <RichText data={product.longDescription} />
              </div>
            </div>
          </AnimatedSection>
        )}
      </div>

      {/* Related products */}
      <RelatedProducts
        categorySlug={product.category?.slug}
        excludeSlug={product.slug}
      />
    </div>
  )
}
