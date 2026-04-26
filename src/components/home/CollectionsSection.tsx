import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'
import { CurtainReveal } from '@/components/common/CurtainReveal'
import { getCollections } from '@/lib/payload'

const demoCollections = [
  {
    id: '1',
    slug: 'essencia',
    name: 'Essência',
    season: 'Verão 2025',
    description: 'A pureza das formas, a leveza do toque. Peças que existem sem exagero, com intenção.',
  },
  {
    id: '2',
    slug: 'brasilidade',
    name: 'Brasilidade',
    season: 'Primavera 2025',
    description: 'Referências da cultura brasileira traduzidas em pontos. Cores, texturas e alma.',
  },
  {
    id: '3',
    slug: 'verao-atemporal',
    name: 'Verão Atemporal',
    season: 'Outono 2024',
    description: 'Peças que atravessam estações — leves, elegantes e sempre relevantes.',
  },
]

export async function CollectionsSection() {
  let collections: any[] = []

  try {
    const result = await getCollections()
    collections = result.docs.filter((c: any) => c.featuredInHome).slice(0, 3)
  } catch {
    // noop — usa demoCollections
  }

  const display = collections.length > 0 ? collections : demoCollections

  return (
    <section className="section-y section-padding bg-brand-offwhite">
      <div className="max-w-screen-xl mx-auto">

        {/* Header da seção */}
        <AnimatedSection className="mb-14">
          <span className="label-small text-brand-taupe">Coleções em Destaque</span>
          <h2 className="heading-display text-display-md text-primary mt-2">
            Cada coleção,<br className="hidden sm:block" /> uma história.
          </h2>
        </AnimatedSection>

        {/* Grid de coleções */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {display.map((collection: any, i: number) => (
            <StaggerItem key={collection.id || collection.slug}>
              <Link
                href={`/colecoes/${collection.slug}`}
                className="group flex flex-col overflow-hidden rounded-sm
                           border border-brand-beige/60
                           hover:border-brand-linen hover:shadow-brand-lg
                           transition-all duration-500"
              >
                {/* Imagem / placeholder */}
                <CurtainReveal className="aspect-[4/5]" delay={i * 0.1}>
                  <div className="relative w-full h-full aspect-[4/5] bg-brand-beige/20">
                    {collection.coverImage?.url ? (
                      <Image
                        src={collection.coverImage.url}
                        alt={collection.name}
                        fill
                        className="object-cover transition-transform duration-700 ease-out-expo
                                   group-hover:scale-[1.04]"
                      />
                    ) : (
                      /* Placeholder fundo bege com logo discreta */
                      <div className="absolute inset-0 bg-gradient-warm flex items-center justify-center">
                        <Image
                          src="/images/logo.png"
                          alt="Petit Crochet"
                          width={120}
                          height={120}
                          className="w-20 h-20 object-contain opacity-20"
                        />
                      </div>
                    )}

                    {/* Overlay gradiente navy suave */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent
                                    group-hover:from-primary/75 transition-all duration-500" />

                    {/* Texto sobre a imagem */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-brand-offwhite
                                    translate-y-0.5 group-hover:translate-y-0
                                    transition-transform duration-500">
                      {collection.season && (
                        <span className="label-small text-brand-beige/70 mb-2 block">
                          {collection.season}
                        </span>
                      )}
                      <h3 className="font-serif text-xl font-medium leading-tight">
                        {collection.name}
                      </h3>
                      {collection.description && (
                        <p className="text-sm text-brand-beige/70 mt-2 line-clamp-2
                                      opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0
                                      transition-all duration-400 delay-75">
                          {collection.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-3
                                      text-[0.68rem] font-semibold uppercase tracking-[0.18em]
                                      text-brand-beige/70 group-hover:text-brand-offwhite
                                      transition-colors duration-300">
                        Ver coleção
                        <ArrowRight className="w-3 h-3 translate-x-0 group-hover:translate-x-1.5
                                               transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </CurtainReveal>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <AnimatedSection delay={0.35} className="flex justify-center mt-12">
          <Button variant="brand-outline" size="lg" asChild>
            <Link href="/colecoes">
              Explorar Coleções
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </AnimatedSection>

      </div>
    </section>
  )
}
