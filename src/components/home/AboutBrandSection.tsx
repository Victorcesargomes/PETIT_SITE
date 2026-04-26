import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import { WordReveal } from '@/components/common/WordReveal'
import { CurtainReveal } from '@/components/common/CurtainReveal'

interface AboutSection {
  title?: string | null
  text?: string | null
  image?: { url?: string | null; alt?: string | null } | null
}

interface AboutBrandSectionProps {
  about?: AboutSection | null
}

export function AboutBrandSection({ about }: AboutBrandSectionProps) {
  const title = about?.title || null
  const text = about?.text || null
  const imageUrl = (about?.image as any)?.url || null
  const imageAlt = (about?.image as any)?.alt || 'PetitCrochet'

  return (
    <section className="section-y section-padding bg-brand-beige/15">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image side */}
          <AnimatedSection direction="left" className="relative order-2 lg:order-1">
            <CurtainReveal className="rounded-sm max-w-sm mx-auto lg:mx-0 aspect-[4/5]">
              <div className="relative w-full h-full aspect-[4/5]">
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 384px, 384px"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-warm flex items-center justify-center">
                    <Image
                      src="/images/logo.png"
                      alt="PetitCrochet"
                      width={200}
                      height={200}
                      className="w-40 h-40 object-contain opacity-30"
                    />
                  </div>
                )}
              </div>
            </CurtainReveal>
            {/* Floating quote */}
            <div
              className="absolute -bottom-6 -right-4 lg:right-auto lg:-left-6 bg-brand-offwhite
                            border border-brand-beige/70 px-5 py-4 max-w-[220px] shadow-brand"
            >
              <p className="font-serif text-sm italic text-foreground leading-relaxed">
                "Cada peça é feita com intenção, afeto e o mais alto padrão de acabamento."
              </p>
              <p className="label-small mt-2 text-brand-taupe">PetitCrochet®</p>
            </div>
          </AnimatedSection>

          {/* Text side */}
          <AnimatedSection direction="right" delay={0.15} className="order-1 lg:order-2">
            <span className="label-small text-brand-taupe">Sobre a Marca</span>
            <WordReveal
              text={title || 'Feito com afeto. Pensado com cuidado.'}
              as="h2"
              className="heading-display text-display-md text-primary mt-3 mb-6"
              delay={0.1}
            />
            <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              {text ? (
                <p>{text}</p>
              ) : (
                <>
                  <p>
                    A PetitCrochet nasceu do amor pelo artesanato e pela crença de que moda pode
                    ser ao mesmo tempo delicada, autoral e sustentável. Cada peça é criada à mão,
                    com fios de alta qualidade e atenção máxima ao acabamento.
                  </p>
                  <p>
                    Mais do que uma marca, somos uma proposta: valorizar o trabalho manual, a
                    identidade e a exclusividade de quem veste. Aqui, cada ponto conta uma
                    história.
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-wrap gap-6 mt-8 pt-8 border-t border-brand-beige">
              <div>
                <p className="font-display text-2xl font-light text-primary">Artesanal</p>
                <p className="label-small mt-0.5">100% feito à mão</p>
              </div>
              <div>
                <p className="font-display text-2xl font-light text-primary">Premium</p>
                <p className="label-small mt-0.5">Materiais selecionados</p>
              </div>
              <div>
                <p className="font-display text-2xl font-light text-primary">Exclusivo</p>
                <p className="label-small mt-0.5">Cada peça é única</p>
              </div>
            </div>

            <Link
              href="/sobre"
              className="inline-flex items-center gap-2 mt-8 label-small text-primary link-underline hover:gap-3 transition-all"
            >
              Conheça nossa história
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
