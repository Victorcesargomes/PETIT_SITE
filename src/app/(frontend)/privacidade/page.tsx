import type { Metadata } from 'next'
import { AnimatedSection } from '@/components/common/AnimatedSection'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: 'Política de Privacidade da PetitCrochet.',
}

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-brand-ivory pt-20 md:pt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <AnimatedSection>
          <span className="label-small text-brand-taupe">Legal</span>
          <h1 className="heading-display text-display-md text-primary mt-2 mb-10">
            Política de Privacidade
          </h1>
          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-6">
            <p>Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
            <h2 className="font-serif text-lg font-medium text-foreground">1. Informações coletadas</h2>
            <p>Coletamos apenas as informações necessárias para processar pedidos sob encomenda e responder mensagens de contato: nome, e-mail, WhatsApp e detalhes da encomenda.</p>
            <h2 className="font-serif text-lg font-medium text-foreground">2. Uso das informações</h2>
            <p>Suas informações são utilizadas exclusivamente para: responder à sua solicitação, processar sua encomenda e entrar em contato quando necessário. Não compartilhamos seus dados com terceiros.</p>
            <h2 className="font-serif text-lg font-medium text-foreground">3. Armazenamento</h2>
            <p>Os dados são armazenados em ambiente seguro e mantidos apenas pelo tempo necessário para atender à sua solicitação.</p>
            <h2 className="font-serif text-lg font-medium text-foreground">4. Seus direitos</h2>
            <p>Você pode solicitar a exclusão dos seus dados a qualquer momento pelo e-mail contato@petitcrochet.com.br.</p>
            <h2 className="font-serif text-lg font-medium text-foreground">5. Contato</h2>
            <p>Para dúvidas sobre esta política, entre em contato: contato@petitcrochet.com.br</p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
