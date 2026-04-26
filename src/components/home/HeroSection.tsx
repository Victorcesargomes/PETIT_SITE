'use client'

import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

function AnimatedCounter({ to, delay = 0 }: { to: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once: true })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    if (!isInView) return
    const controls = animate(count, to, {
      duration: 2.2,
      delay,
      ease: [0.25, 0.1, 0.25, 1],
    })
    return controls.stop
  }, [isInView, count, to, delay])

  return <motion.span ref={ref}>{rounded}</motion.span>
}

interface HeroBanner {
  headline?: string | null
  subheadline?: string | null
  image?: { url?: string | null; alt?: string | null } | null
  imageAlt?: string | null
}

interface HeroSectionProps {
  hero?: HeroBanner | null
}

export function HeroSection({ hero }: HeroSectionProps) {
  const headline = hero?.headline || null
  const subheadline = hero?.subheadline || null
  const heroImageUrl = (hero?.image as any)?.url || '/images/CAVALO_MARINHO.png'
  const heroImageAlt = hero?.imageAlt || (hero?.image as any)?.alt || 'Petit Crochet — Crochê Artesanal'

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-offwhite">
      {/* Background texture */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-offwhite via-brand-offwhite to-brand-beige/20 opacity-80 pointer-events-none" />

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-[45vw] h-[65vh] bg-brand-beige/20 rounded-l-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[40vh] bg-brand-beige/15 rounded-tr-full blur-3xl pointer-events-none" />

      <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[85vh] py-28">
          {/* Text content */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="label-small text-brand-taupe">
                Crochê Artesanal de Alto Padrão
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="heading-display text-display-lg md:text-display-xl text-primary leading-[1.05]"
            >
              {headline ? (
                headline
              ) : (
                <>
                  Arte que
                  <br />
                  <em className="font-light not-italic text-brand-mocha">veste.</em>
                  <br />
                  Crochê que
                  <br />
                  <em className="font-light not-italic">encanta.</em>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-base text-muted-foreground leading-relaxed max-w-sm"
            >
              {subheadline ||
                'Peças autorais feitas à mão com o mais alto padrão de acabamento. Cada ponto carrega intenção, delicadeza e identidade única.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button variant="brand-primary" size="lg" asChild>
                <Link href="/catalogo">
                  Ver Catálogo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="brand-ghost" size="lg" asChild>
                <Link href="/encomenda">Fazer Encomenda</Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="flex items-center gap-8 pt-4 border-t border-brand-beige"
            >
              <div>
                <p className="font-display text-2xl font-light text-primary">
                  <AnimatedCounter to={100} delay={1.0} />%
                </p>
                <p className="label-small mt-0.5">Artesanal</p>
              </div>
              <div className="w-px h-8 bg-brand-sand" />
              <div>
                <p className="font-display text-2xl font-light text-primary">Único</p>
                <p className="label-small mt-0.5">Cada peça</p>
              </div>
              <div className="w-px h-8 bg-brand-sand" />
              <div>
                <p className="font-display text-2xl font-light text-primary">Premium</p>
                <p className="label-small mt-0.5">Acabamento</p>
              </div>
            </motion.div>
          </div>

          {/* Hero image */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative"
            >
              {/* Main image container */}
              <div className="relative aspect-[4/5] lg:aspect-[3/4] max-w-lg lg:max-w-none ml-auto rounded-sm overflow-hidden bg-brand-beige/30">
                <Image
                  src={heroImageUrl}
                  alt={heroImageAlt}
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.9 }}
                className="absolute -bottom-6 -left-6 lg:-left-10 bg-primary text-primary-foreground
                           px-5 py-4 rounded-sm shadow-brand-xl max-w-[200px]"
              >
                <p className="label-small text-brand-sand/60 mb-1">Última coleção</p>
                <p className="font-serif text-base font-medium">Essência</p>
                <p className="text-xs text-brand-sand/70 mt-0.5">Verão 2025</p>
              </motion.div>

              {/* Decorative dot grid */}
              <div
                className="absolute -top-6 -right-6 w-20 h-20 opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(circle, #090044 1px, transparent 1px)',
                  backgroundSize: '8px 8px',
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-brand-taupe/40"
        />
        <span className="label-small text-brand-taupe/40">Rolar</span>
      </motion.div>
    </section>
  )
}
