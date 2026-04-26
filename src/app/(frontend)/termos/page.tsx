import type { Metadata } from 'next'
import { AnimatedSection } from '@/components/common/AnimatedSection'

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: 'Termos de Uso da PetitCrochet.',
}

export default function TermosPage() {
  return (
    <div className="min-h-screen bg-brand-ivory pt-20 md:pt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <AnimatedSection>
          <span className="label-small text-brand-taupe">Legal</span>
          <h1 className="heading-display text-display-md text-primary mt-2 mb-10">
            Termos de Uso
          </h1>
          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-6">
            <p>Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
            <h2 className="font-serif text-lg font-medium text-foreground">1. Sobre o site</h2>
            <p>O site PetitCrochet é uma vitrine digital e canal de encomendas da marca PetitCrochet. Não realizamos vendas ou cobranças online.</p>
            <h2 className="font-serif text-lg font-medium text-foreground">2. Pedidos sob encomenda</h2>
            <p>O formulário de encomenda é apenas uma solicitação inicial. Nenhum compromisso financeiro é gerado até o alinhamento direto com a equipe PetitCrochet via WhatsApp ou e-mail.</p>
            <h2 className="font-serif text-lg font-medium text-foreground">3. Propriedade intelectual</h2>
            <p>Todas as imagens, textos, designs e criações presentes neste site são propriedade exclusiva da PetitCrochet e não podem ser reproduzidos sem autorização.</p>
            <h2 className="font-serif text-lg font-medium text-foreground">4. Limitação de responsabilidade</h2>
            <p>As informações de disponibilidade de estoque são atualizadas regularmente, mas podem sofrer variações. Entre em contato para confirmar disponibilidade.</p>
            <h2 className="font-serif text-lg font-medium text-foreground">5. Contato</h2>
            <p>Dúvidas sobre os termos: contato@petitcrochet.com.br</p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}
