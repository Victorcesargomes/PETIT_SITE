'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MessageSquare, Palette, Scissors, Package } from 'lucide-react'
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/common/AnimatedSection'
import { Button } from '@/components/ui/button'

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Solicite sua encomenda',
    description:
      'Preencha o formulário com os detalhes da peça que deseja: produto, tamanho, cor, personalizações e prazo.',
  },
  {
    icon: Palette,
    number: '02',
    title: 'Alinhamento criativo',
    description:
      'Nossa equipe entra em contato para confirmar os detalhes, alinhar expectativas e confirmar sua encomenda.',
  },
  {
    icon: Scissors,
    number: '03',
    title: 'Produção artesanal',
    description:
      'Sua peça é produzida à mão, com atenção máxima ao detalhe, acabamento e qualidade dos materiais.',
  },
  {
    icon: Package,
    number: '04',
    title: 'Entrega especial',
    description:
      'A peça chega até você com cuidado, embalada com a delicadeza que cada criação merece.',
  },
]

export function HowItWorksSection() {
  return (
    <section className="section-y section-padding bg-primary text-primary-foreground overflow-hidden relative">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle, #FAF9F6 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative max-w-screen-xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="label-small text-brand-sand/50">Processo</span>
          <h2 className="heading-display text-display-md text-brand-cream mt-2">
            Como Funciona o
            <br />
            Pedido Sob Encomenda
          </h2>
          <p className="text-brand-sand/70 mt-4 max-w-md mx-auto">
            Do conceito à peça finalizada, cada etapa é feita com cuidado e comunicação direta
            com você.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <StaggerItem key={step.number}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-start gap-3">
                  <span className="font-display text-5xl font-light text-brand-sand/20 leading-none">
                    {step.number}
                  </span>
                </div>
                <div className="w-10 h-10 flex items-center justify-center rounded-sm bg-brand-sand/10 border border-brand-sand/20">
                  <step.icon className="w-5 h-5 text-brand-sand/70" />
                </div>
                <h3 className="font-serif text-lg font-medium text-brand-cream">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-sand/60 leading-relaxed">{step.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection delay={0.4} className="text-center mt-14">
          <Button variant="brand-light" size="lg" asChild>
            <Link href="/encomenda">Fazer minha encomenda agora</Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
