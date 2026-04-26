import type { Metadata } from 'next'
import { HeroSection } from '@/components/home/HeroSection'
import { CollectionsSection } from '@/components/home/CollectionsSection'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { MessageCircle } from 'lucide-react'
import { getSiteSettings } from '@/lib/payload'
import { getTestimonials } from '@/lib/payload'

export const metadata: Metadata = {
  title: 'Petit Crochet — Crochê Artesanal de Alto Padrão',
  description:
    'Peças exclusivas em crochê artesanal. Coleções autorais e criações sob medida. Cada ponto, uma história feita com afeto.',
  openGraph: {
    title: 'Petit Crochet — Crochê Artesanal de Alto Padrão',
    description: 'Peças exclusivas em crochê artesanal. Coleções autorais e criações sob medida.',
    type: 'website',
  },
}

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999'
const whatsappMsg = encodeURIComponent('Olá! Gostaria de saber mais sobre os produtos Petit Crochet.')

export default async function HomePage() {
  const [siteSettings, testimonialsResult] = await Promise.all([
    getSiteSettings().catch(() => null),
    getTestimonials().catch(() => ({ docs: [] })),
  ])

  return (
    <>
      <HeroSection hero={siteSettings?.heroBanner as any} />
      <CollectionsSection />
      <TestimonialsSection
        testimonials={testimonialsResult.docs as any}
        googleRating={(siteSettings as any)?.googleRating as number | undefined}
        googleReviewCount={(siteSettings as any)?.googleReviewCount as number | undefined}
        googleProfileUrl={(siteSettings as any)?.googleProfileUrl as string | undefined}
      />

      {/* Floating WhatsApp button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5
                   bg-[#25D366] text-white px-4 py-3 rounded-full shadow-brand-xl
                   hover:bg-[#20bf5b] hover:scale-105
                   transition-all duration-300 group"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-5 h-5 flex-shrink-0" />
        <span className="text-xs font-medium whitespace-nowrap overflow-hidden
                         max-w-0 group-hover:max-w-[120px] transition-all duration-300">
          Falar no WhatsApp
        </span>
      </a>
    </>
  )
}
