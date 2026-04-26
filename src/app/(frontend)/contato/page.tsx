import type { Metadata } from 'next'
import { AnimatedSection } from '@/components/common/AnimatedSection'
import { ContactForm } from '@/components/order/ContactForm'
import { Instagram, MessageCircle, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Entre em contato com a PetitCrochet. Estamos aqui para responder suas dúvidas.',
}

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999'

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-brand-ivory pt-20 md:pt-24">
      <div className="bg-brand-cream border-b border-brand-sand/50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <AnimatedSection>
            <span className="label-small text-brand-taupe">Fale conosco</span>
            <h1 className="heading-display text-display-lg text-primary mt-2">Contato</h1>
            <p className="text-muted-foreground mt-3 max-w-md">
              Dúvidas, informações ou apenas dizer olá — estamos aqui.
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <AnimatedSection>
              <ContactForm />
            </AnimatedSection>
          </div>

          <div className="lg:col-span-1">
            <AnimatedSection delay={0.15} className="flex flex-col gap-6">
              <div className="bg-brand-cream border border-brand-sand rounded-sm p-6 flex flex-col gap-5">
                <p className="label-small text-brand-taupe">Canais de atendimento</p>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 bg-[#25D366]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">WhatsApp</p>
                    <p className="text-xs text-muted-foreground">Resposta rápida</p>
                  </div>
                </a>
                <a
                  href="https://instagram.com/petitcrochet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 bg-brand-beige/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-4 h-4 text-brand-taupe" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">@petitcrochet</p>
                    <p className="text-xs text-muted-foreground">Instagram</p>
                  </div>
                </a>
                <a
                  href="mailto:contato@petitcrochet.com.br"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 bg-brand-sand/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-brand-taupe" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">E-mail</p>
                    <p className="text-xs text-muted-foreground">contato@petitcrochet.com.br</p>
                  </div>
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </div>
  )
}
