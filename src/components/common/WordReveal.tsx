'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

type Tag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'

interface WordRevealProps {
  text: string
  className?: string
  delay?: number
  as?: Tag
  stagger?: number
}

export function WordReveal({
  text,
  className,
  delay = 0,
  as: Tag = 'h2',
  stagger = 0.07,
}: WordRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref as React.RefObject<Element>, { once: true, margin: '-8% 0px' })

  const words = text.split(' ')

  return (
    <Tag ref={ref as any} className={cn('overflow-hidden', className)}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden" style={{ marginRight: '0.28em' }}>
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{
              duration: 0.72,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
