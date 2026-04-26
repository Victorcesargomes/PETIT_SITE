import Link from 'next/link'
import { ArrowLeft, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-cream flex items-center justify-center px-4">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[40vw] h-[50vh] bg-brand-sand/20 rounded-l-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[30vw] h-[35vh] bg-brand-blush/20 rounded-tr-full blur-3xl" />
      </div>

      <div className="relative text-center max-w-lg mx-auto">
        {/* 404 number */}
        <p className="font-display font-light text-[9rem] leading-none text-brand-sand select-none">
          404
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className="h-px w-12 bg-brand-nude" />
          <Search className="w-4 h-4 text-brand-taupe" />
          <div className="h-px w-12 bg-brand-nude" />
        </div>

        <h1 className="heading-display text-display-sm text-primary mb-4">
          Página não encontrada
        </h1>
        <p className="text-muted-foreground leading-relaxed mb-10">
          A página que você está procurando não existe ou foi movida. Explore nosso catálogo ou
          volte ao início.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="brand-primary" size="lg" asChild>
            <Link href="/catalogo">Ver Catálogo</Link>
          </Button>
          <Button variant="brand-outline" size="lg" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4" />
              Início
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
