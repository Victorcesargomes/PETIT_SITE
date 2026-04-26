import type { Metadata } from 'next'
import { Suspense } from 'react'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import { CustomOrderForm } from '@/components/order/CustomOrderForm'

export const metadata: Metadata = {
  title: 'Fazer Encomenda',
  description:
    'Solicite sua peça exclusiva em crochê artesanal. Preencha o formulário e nossa equipe entrará em contato.',
}

export default function EncomendaPage() {
  return (
    <div className="min-h-screen bg-brand-ivory pt-20 md:pt-24">
      {/* Header */}
      <div className="bg-brand-cream border-b border-brand-sand/50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <AnimatedSection>
            <span className="label-small text-brand-taupe">Exclusividade sob medida</span>
            <h1 className="heading-display text-display-lg text-primary mt-2">
              Sua Encomenda
            </h1>
            <p className="text-muted-foreground mt-3 max-w-lg">
              Preencha o formulário abaixo com os detalhes da sua peça. Nossa equipe entrará em
              contato para alinhar todos os detalhes e confirmar sua encomenda.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <Suspense fallback={<div className="min-h-[640px] rounded-sm border border-brand-sand bg-brand-cream/40" />}>
                <CustomOrderForm />
              </Suspense>
            </AnimatedSection>
          </div>

          {/* Info sidebar */}
          <div className="lg:col-span-1">
            <AnimatedSection delay={0.15} className="flex flex-col gap-8 sticky top-28">
              <div className="bg-brand-cream border border-brand-sand rounded-sm p-6">
                <p className="label-small text-brand-taupe mb-4">Como funciona</p>
                <ol className="flex flex-col gap-4">
                  {[
                    { n: '01', text: 'Preencha o formulário com os detalhes da sua peça.' },
                    { n: '02', text: 'Nossa equipe analisa e entra em contato em até 48h.' },
                    { n: '03', text: 'Alinhamos os detalhes e confirmamos a encomenda.' },
                    { n: '04', text: 'Sua peça é produzida artesanalmente com cuidado.' },
                    { n: '05', text: 'Entrega especial com a delicadeza que você merece.' },
                  ].map((step) => (
                    <li key={step.n} className="flex items-start gap-3">
                      <span className="font-display text-sm font-light text-brand-taupe/50 mt-0.5 flex-shrink-0 w-5">
                        {step.n}
                      </span>
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {step.text}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-primary text-primary-foreground rounded-sm p-6">
                <p className="label-small text-brand-sand/50 mb-3">Prefere pelo WhatsApp?</p>
                <p className="text-sm text-brand-sand/70 mb-4 leading-relaxed">
                  Se preferir, pode nos chamar diretamente pelo WhatsApp para conversar sobre
                  sua encomenda.
                </p>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999'}?text=${encodeURIComponent('Olá! Gostaria de fazer uma encomenda.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-cream
                             hover:text-brand-sand transition-colors"
                >
                  Abrir WhatsApp →
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  )
}
