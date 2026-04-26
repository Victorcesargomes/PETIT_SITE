'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

interface CurtainRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function CurtainReveal({ children, className, delay = 0 }: CurtainRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-6% 0px' })

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div
        className="w-full h-full"
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={isInView ? { clipPath: 'inset(0 0% 0 0)' } : {}}
        transition={{ duration: 0.9, delay, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}
