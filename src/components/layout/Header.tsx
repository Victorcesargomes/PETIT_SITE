'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Início',         href: '/' },
  { label: 'Coleções',       href: '/colecoes' },
  { label: 'Sob Medida',     href: '/encomenda' },
  { label: 'Nossa Essência', href: '/sobre' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-brand-offwhite/95 backdrop-blur-md shadow-brand-sm border-b border-brand-beige/60'
            : 'bg-transparent',
        )}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 relative z-10">
              <Image
                src="/images/CAVALO_MARINHO.png"
                alt="Petit Crochet"
                width={200}
                height={200}
                className="h-14 md:h-16 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'label-small link-underline transition-colors duration-200',
                    scrolled
                      ? 'text-foreground hover:text-primary'
                      : 'text-foreground/80 hover:text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/encomenda"
                className={cn(
                  'hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.12em]',
                  'bg-primary text-primary-foreground rounded-sm',
                  'transition-all duration-300 hover:bg-primary/90 hover:shadow-brand',
                )}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Encomendar
              </Link>

              <button
                className="md:hidden p-2 text-foreground"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-x-0 top-16 z-40 bg-brand-offwhite border-b border-brand-beige shadow-brand-lg md:hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className="block text-lg font-serif text-foreground hover:text-primary transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="pt-4 border-t border-brand-beige"
              >
                <Link
                  href="/encomenda"
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5
                             bg-primary text-primary-foreground text-sm font-medium uppercase tracking-[0.12em]
                             rounded-sm transition-all hover:bg-primary/90"
                  onClick={() => setMobileOpen(false)}
                >
                  <ShoppingBag className="w-4 h-4" />
                  Fazer Encomenda
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
