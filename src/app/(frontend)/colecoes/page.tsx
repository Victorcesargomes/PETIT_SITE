import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getCollections } from '@/lib/payload'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/common/AnimatedSection'

export const metadata: Metadata = {
  title: 'Coleções',
  description: 'Explore todas as coleções da PetitCrochet. Cada coleção é um universo de identidade visual e proposta estética única.',
}

export default async function ColecoesPage() {
  let collections: any[] = []

  try {
    const result = await getCollections()
    collections = result.docs
  } catch {
    // noop
  }

  const display = collections.length > 0 ? collections : demoCollections

  return (
    <div className="min-h-screen bg-brand-ivory pt-20 md:pt-24">
      <div className="bg-brand-cream border-b border-brand-sand/50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <AnimatedSection>
            <span className="label-small text-brand-taupe">Universo PetitCrochet</span>
            <h1 className="heading-display text-display-lg text-primary mt-2">Coleções</h1>
            <p className="text-muted-foreground mt-3 max-w-md">
              Cada coleção é um capítulo da nossa história — pensada com coerência visual e
              identidade única.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {display.map((col: any) => (
            <StaggerItem key={col.id || col.slug}>
              <Link
                href={`/colecoes/${col.slug}`}
                className="group block overflow-hidden rounded-sm border border-brand-sand/50
                           hover:border-brand-nude hover:shadow-brand-lg transition-all duration-500"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-sand/20">
                  {col.coverImage?.url ? (
                    <Image
                      src={col.coverImage.url}
                      alt={col.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-warm flex items-center justify-center">
                      <Image src="/images/logo.png" alt="PetitCrochet" width={120} height={120} className="w-24 h-24 object-contain opacity-30" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent" />
                </div>
                <div className="p-5 bg-brand-cream">
                  {col.season && <p className="label-small mb-1">{col.season}</p>}
                  <h2 className="font-serif text-xl font-medium text-primary">{col.name}</h2>
                  {col.description && (
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{col.description}</p>
                  )}
                  <div className="flex items-center gap-1.5 mt-4 text-xs font-medium uppercase tracking-wider text-primary group-hover:gap-2.5 transition-all">
                    Ver coleção
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  )
}

const demoCollections = [
  { id: '1', slug: 'essencia', name: 'Essência', season: 'Verão 2025', description: 'A pureza das formas, a leveza do toque.' },
  { id: '2', slug: 'brisa', name: 'Brisa', season: 'Primavera 2025', description: 'Peças fluidas e delicadas inspiradas no vento suave.' },
  { id: '3', slug: 'serena', name: 'Serena', season: 'Outono 2024', description: 'Tons quentes, texturas ricas. Conforto e sofisticação.' },
]
