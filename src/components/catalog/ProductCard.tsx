'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { StatusBadge } from '@/components/common/StatusBadge'
import { truncate, type ProductStatus } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  slug: string
  name: string
  shortDescription: string
  status: ProductStatus
  collectionName?: string
  categoryName?: string
  imageUrl?: string
  imageAlt?: string
  className?: string
}

export function ProductCard({
  slug,
  name,
  shortDescription,
  status,
  collectionName,
  categoryName,
  imageUrl,
  imageAlt,
  className,
}: ProductCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn('card-product group', className)}
    >
      <Link href={`/catalogo/${slug}`} className="block" aria-label={`Ver ${name}`}>
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-brand-sand/20">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={imageAlt || name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out-expo
                         group-hover:scale-[1.07]"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-blush via-brand-sand to-brand-linen">
              <Image
                src="/images/logo.png"
                alt="PetitCrochet"
                width={120}
                height={120}
                className="w-20 h-20 object-contain opacity-40"
              />
            </div>
          )}

          {/* Status badge */}
          <div className="absolute top-3 left-3">
            <StatusBadge status={status} />
          </div>

          {/* Hover overlay — slides up from bottom */}
          <div
            className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0
                       transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]
                       bg-gradient-to-t from-primary/90 via-primary/60 to-transparent
                       pt-14 pb-5 px-5"
          >
            <span
              className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase
                         tracking-[0.18em] text-brand-cream/90"
            >
              Ver produto
              <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0" />
            </span>
          </div>

          {/* Subtle top vignette on hover */}
          <div
            className="absolute inset-0 bg-primary/0 group-hover:bg-primary/8
                       transition-colors duration-500 pointer-events-none"
          />
        </div>

        {/* Info */}
        <div className="p-4 sm:p-5">
          {(collectionName || categoryName) && (
            <p className="label-small mb-2 text-brand-taupe/70">{collectionName || categoryName}</p>
          )}
          <h3
            className="font-serif text-base font-medium text-foreground mb-1.5
                       group-hover:text-primary transition-colors duration-300"
          >
            {name}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {truncate(shortDescription, 90)}
          </p>
          {/* Thin accent line */}
          <div
            className="mt-4 h-px w-0 group-hover:w-8 bg-brand-nude
                       transition-all duration-500 ease-out-expo"
          />
        </div>
      </Link>
    </motion.article>
  )
}

// Skeleton loader
export function ProductCardSkeleton() {
  return (
    <div className="card-product animate-pulse">
      <div className="aspect-[3/4] bg-brand-sand/40" />
      <div className="p-5 space-y-2.5">
        <div className="h-2.5 bg-brand-sand/60 rounded w-1/3" />
        <div className="h-4 bg-brand-sand/80 rounded w-3/4" />
        <div className="h-3 bg-brand-sand/40 rounded w-full" />
        <div className="h-3 bg-brand-sand/40 rounded w-2/3" />
      </div>
    </div>
  )
}
