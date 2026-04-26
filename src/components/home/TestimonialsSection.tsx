'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'

interface Testimonial {
  id: string
  text: string
  authorName: string
  city: string
  rating?: number | null
  photo?: { url?: string | null } | null
  order?: number | null
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[]
  googleRating?: number
  googleReviewCount?: number
  googleProfileUrl?: string
}

const fallbackTestimonials: Testimonial[] = [
  {
    id: 'fallback-1',
    text: 'Recebi meu vestido e me senti única. O acabamento é impecável, nada parecido com o que encontro nas lojas.',
    authorName: 'Ana Carolina',
    city: 'Recife, PE',
    rating: 5,
  },
  {
    id: 'fallback-2',
    text: 'Fiz uma encomenda personalizada e a Kathlen entendeu exatamente o que eu queria. Peça perfeita, entrega no prazo.',
    authorName: 'Mariana Lopes',
    city: 'São Paulo, SP',
    rating: 5,
  },
  {
    id: 'fallback-3',
    text: 'O crochê dela é diferente — tem caimento, tem moda, tem identidade. Já fiz três pedidos e cada um superou o anterior.',
    authorName: 'Fernanda Souza',
    city: 'Fortaleza, CE',
    rating: 5,
  },
]

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const sizeClass = size === 'md' ? 'w-5 h-5' : 'w-3.5 h-3.5'
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${sizeClass} ${
            i < Math.round(rating)
              ? 'text-brand-beige fill-brand-beige'
              : 'text-brand-beige/30'
          }`}
        />
      ))}
    </div>
  )
}

function GoogleBadge({
  rating,
  reviewCount,
  profileUrl,
}: {
  rating?: number
  reviewCount?: number
  profileUrl?: string
}) {
  if (!rating) return null

  const content = (
    <div
      className="inline-flex items-center gap-3 px-5 py-2.5 rounded-sm
                 border border-brand-beige/25 bg-brand-offwhite/[0.06]
                 hover:bg-brand-offwhite/[0.1] hover:border-brand-beige/40
                 transition-all duration-300"
    >
      <StarRating rating={rating} size="md" />
      <span className="text-brand-beige font-display text-2xl font-semibold">
        {rating.toFixed(1)}
      </span>
      <span className="text-brand-offwhite/50 text-sm">
        {reviewCount
          ? `${reviewCount} avaliações no Google`
          : 'Avaliações no Google'}
      </span>
    </div>
  )

  if (profileUrl) {
    return (
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block"
      >
        {content}
      </a>
    )
  }

  return content
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-5 p-7 rounded-sm h-full
                 border border-brand-beige/20
                 bg-brand-offwhite/[0.04]
                 hover:bg-brand-offwhite/[0.07]
                 hover:border-brand-beige/35
                 transition-all duration-400"
    >
      {/* Aspas decorativas */}
      <span
        className="font-display text-6xl font-light leading-none select-none"
        style={{ color: 'rgba(235, 215, 180, 0.25)' }}
        aria-hidden
      >
        &ldquo;
      </span>

      {/* Depoimento */}
      <p className="text-brand-offwhite/85 text-[0.95rem] leading-[1.75] -mt-6 flex-1">
        {testimonial.text}
      </p>

      {/* Assinatura */}
      <div className="flex items-center gap-3 pt-2 border-t border-brand-beige/15">
        {testimonial.photo?.url ? (
          <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={testimonial.photo.url}
              alt={testimonial.authorName}
              width={32}
              height={32}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                        font-serif text-sm font-medium text-primary"
            style={{ backgroundColor: 'rgba(235, 215, 180, 0.25)' }}
          >
            {testimonial.authorName.charAt(0)}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-brand-beige font-medium text-sm truncate">
            {testimonial.authorName}
          </p>
          <p className="text-brand-beige/50 text-xs">{testimonial.city}</p>
        </div>
        {testimonial.rating && (
          <StarRating rating={testimonial.rating} />
        )}
      </div>
    </motion.div>
  )
}

export function TestimonialsSection({
  testimonials,
  googleRating,
  googleReviewCount,
  googleProfileUrl,
}: TestimonialsSectionProps) {
  const display = testimonials.length > 0 ? testimonials : fallbackTestimonials
  const useCarousel = display.length > 3
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 5)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5)
  }

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const cardWidth = el.querySelector('.snap-start')?.clientWidth ?? 300
    const gap = 28
    const amount = direction === 'left' ? -(cardWidth + gap) : cardWidth + gap
    el.scrollBy({ left: amount, behavior: 'smooth' })
    setTimeout(checkScroll, 350)
  }

  return (
    <section className="relative section-y section-padding bg-primary overflow-hidden">
      {/* Decoração de fundo: pontilhado off-white */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #FAF9F6 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-screen-xl mx-auto">
        {/* Título */}
        <AnimatedSection className="mb-10">
          <span className="label-small text-brand-beige/60">Prova Social</span>
          <h2 className="heading-display text-display-md text-brand-offwhite mt-2">
            Quem veste, sente.
          </h2>
          <p className="text-brand-beige/60 mt-3 max-w-sm text-sm leading-relaxed">
            Cada peça tem a história de quem a encomendou — e de quem a fez com as próprias mãos.
          </p>
        </AnimatedSection>

        {/* Selo Google */}
        <AnimatedSection delay={0.1} className="mb-12">
          <GoogleBadge
            rating={googleRating}
            reviewCount={googleReviewCount}
            profileUrl={googleProfileUrl}
          />
        </AnimatedSection>

        {/* Depoimentos */}
        {useCarousel ? (
          /* Carrossel horizontal */
          <div className="relative">
            {/* Seta esquerda */}
            {canScrollLeft && (
              <button
                onClick={() => scroll('left')}
                className="absolute -left-3 top-1/2 -translate-y-1/2 z-10
                           w-10 h-10 rounded-full bg-brand-beige/20 border border-brand-beige/30
                           flex items-center justify-center text-brand-beige
                           hover:bg-brand-beige/30 transition-all duration-200
                           lg:-left-5"
                aria-label="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {/* Track */}
            <div
              ref={scrollRef}
              onScroll={checkScroll}
              className="flex gap-5 lg:gap-7 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-1 px-1"
            >
              {display.map((t) => (
                <div
                  key={t.id}
                  className="snap-start flex-shrink-0 w-[85%] sm:w-[45%] lg:w-[calc(33.333%-19px)]"
                >
                  <TestimonialCard testimonial={t} />
                </div>
              ))}
            </div>

            {/* Seta direita */}
            {canScrollRight && (
              <button
                onClick={() => scroll('right')}
                className="absolute -right-3 top-1/2 -translate-y-1/2 z-10
                           w-10 h-10 rounded-full bg-brand-beige/20 border border-brand-beige/30
                           flex items-center justify-center text-brand-beige
                           hover:bg-brand-beige/30 transition-all duration-200
                           lg:-right-5"
                aria-label="Próximo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        ) : (
          /* Grid tradicional (3 ou menos) */
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
            {display.map((t) => (
              <StaggerItem key={t.id}>
                <TestimonialCard testimonial={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        {/* CTA */}
        <AnimatedSection delay={0.4} className="mt-14 flex flex-wrap items-center gap-5">
          <Button
            variant="brand-outline"
            size="lg"
            className="border-brand-beige text-brand-beige hover:bg-brand-beige hover:text-primary"
            asChild
          >
            <Link href="/encomenda">Encomendar a minha peça</Link>
          </Button>
          <Button
            variant="brand-ghost"
            size="lg"
            className="text-brand-beige/70 hover:text-brand-beige hover:bg-brand-beige/10"
            asChild
          >
            <Link href="/colecoes">Ver coleções</Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
