import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Sobre a Marca',
  description:
    'Conheça a história da Petit Crochet — uma marca autoral fundada por Kathlen Melo, nascida do amor pelo artesanato e pela valorização da silhueta feminina.',
}

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-background pt-20 md:pt-24">

      {/* Hero banner */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <AnimatedSection className="max-w-3xl">
            <span className="label-small text-brand-beige/60 tracking-widest">Nossa história</span>
            <h1 className="heading-display text-display-lg md:text-display-xl text-brand-offwhite mt-4 leading-[1.1]">
              De um momento especial,<br />
              nasceu uma marca feita à<br />
              mão, com propósito.
            </h1>
          </AnimatedSection>
        </div>
      </div>

      {/* Story — foto + texto */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Foto da fundadora */}
          <AnimatedSection direction="left" className="lg:sticky lg:top-28">
            <div className="relative">
              <div className="aspect-[3/4] rounded-sm overflow-hidden bg-brand-beige/20 shadow-brand-lg">
                <Image
                  src="/images/KATHLEN.jpeg"
                  alt="Kathlen Melo — Fundadora da Petit Crochet"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              {/* Caption elegante */}
              <div className="mt-4 flex items-center gap-3">
                <div className="w-6 h-px bg-brand-beige" />
                <p className="label-small text-muted-foreground">Kathlen Melo, fundadora</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Texto institucional */}
          <AnimatedSection direction="right" delay={0.15} className="flex flex-col gap-8 pt-2">

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-6 text-muted-foreground leading-[1.85] text-[0.975rem]">
                <p>
                  Petit Crochet nasceu de forma muito especial, a partir de um momento pessoal
                  que despertou uma nova paixão.
                </p>
                <p>
                  Em 2016, ao buscar um biquíni de crochê para usar em sua lua de mel, Kathlen
                  Melo descobriu não apenas o encanto pelas peças artesanais, mas também o
                  desejo de criar com as próprias mãos. O que começou como uma necessidade se
                  transformou em amor pelo crochê e pela criação de peças únicas.
                </p>
                <p>
                  Desde então, a marca vem se dedicando à produção de roupas femininas em
                  crochê, explorando desafios que vão além do artesanal tradicional — como a
                  modelagem, o caimento no corpo e a valorização da silhueta feminina. Cada peça
                  é pensada para unir beleza, conforto e autenticidade.
                </p>
                <p>
                  Fundada oficialmente em 2017, a Petit Crochet vem construindo sua história
                  com propósito, oferecendo peças que equilibram elegância e acessibilidade,
                  sempre com atenção aos detalhes e identidade própria.
                </p>
                <p>
                  Por trás da marca está Kathlen Melo, pernambucana, nascida em 1996, que
                  conduz cada criação com sensibilidade, dedicação e olhar cuidadoso para o
                  feminino.
                </p>
              </div>

              {/* Quote de destaque */}
              <blockquote className="border-l-2 border-brand-beige pl-6 py-2 my-2">
                <p className="heading-display text-display-xs text-primary italic font-light leading-snug">
                  Mais do que roupas, a Petit Crochet entrega essência em cada ponto.
                </p>
              </blockquote>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button variant="brand-primary" size="lg" asChild>
                <Link href="/catalogo">Explorar Catálogo</Link>
              </Button>
              <Button variant="brand-outline" size="lg" asChild>
                <Link href="/encomenda">Fazer Encomenda</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Linha divisória em beige */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-brand-beige/60" />
      </div>

      {/* Valores */}
      <div className="bg-background">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <AnimatedSection className="mb-14">
            <span className="label-small text-brand-taupe">O que nos move</span>
            <h2 className="heading-display text-display-md text-primary mt-3">
              Nossos valores
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Artesanalidade',
                description:
                  'Todo produto é feito à mão, com fios cuidadosamente selecionados e técnicas aprimoradas ao longo de anos de prática.',
              },
              {
                title: 'Exclusividade',
                description:
                  'Não acreditamos em produção em massa. Cada peça é única, criada com intenção para a pessoa que a vestirá.',
              },
              {
                title: 'Cuidado',
                description:
                  'Cada criação carrega atenção aos detalhes, ao caimento e à silhueta — porque uma peça bem feita transforma quem a veste.',
              },
            ].map((v) => (
              <AnimatedSection key={v.title} className="flex flex-col gap-4">
                <div className="w-8 h-px bg-brand-beige" />
                <h3 className="font-serif text-lg font-medium text-primary">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      {/* CTA final */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <AnimatedSection className="max-w-xl">
            <span className="label-small text-brand-beige/60">Conheça as peças</span>
            <h2 className="heading-display text-display-md text-brand-offwhite mt-3 mb-6">
              Cada ponto,<br />uma história.
            </h2>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="brand-outline"
                size="lg"
                className="border-brand-beige text-brand-beige hover:bg-brand-beige hover:text-primary"
                asChild
              >
                <Link href="/catalogo">Ver Catálogo</Link>
              </Button>
              <Button
                variant="brand-ghost"
                size="lg"
                className="text-brand-beige/80 hover:text-brand-beige hover:bg-brand-beige/10"
                asChild
              >
                <Link href="/encomenda">Fazer Encomenda</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>

    </div>
  )
}
