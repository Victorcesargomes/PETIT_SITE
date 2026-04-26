import Link from 'next/link'
import Image from 'next/image'
import { Instagram, MessageCircle } from 'lucide-react'

const navLinks = [
  { label: 'Início',         href: '/' },
  { label: 'Coleções',       href: '/colecoes' },
  { label: 'Sob Medida',     href: '/encomenda' },
  { label: 'Nossa Essência', href: '/sobre' },
  { label: 'Contato',        href: '/contato' },
]

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999'
const whatsappMsg = encodeURIComponent(
  'Olá! Gostaria de saber mais sobre os produtos Petit Crochet.',
)

export function Footer() {
  return (
    <footer className="bg-brand-midnight text-brand-offwhite">

      {/* Linha bege topo */}
      <div className="h-px bg-brand-beige/20" />

      {/* Corpo */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* Coluna 1: marca */}
          <div className="flex flex-col gap-5">
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt="Petit Crochet"
                width={200}
                height={200}
                className="h-14 w-auto object-contain opacity-90"
              />
            </Link>
            <p className="text-sm text-brand-beige/60 leading-relaxed max-w-xs">
              Peças exclusivas em crochê artesanal — feitas à mão com afeto, identidade e
              acabamento de alto padrão.
            </p>

            {/* Redes sociais */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com/petitcrochet"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center w-9 h-9 rounded-full
                           border border-brand-beige/20 text-brand-beige/50
                           hover:text-brand-offwhite hover:border-brand-beige/50
                           transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex items-center justify-center w-9 h-9 rounded-full
                           border border-brand-beige/20 text-brand-beige/50
                           hover:text-brand-offwhite hover:border-brand-beige/50
                           transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Coluna 2: navegação */}
          <div className="flex flex-col gap-4">
            <p className="label-small text-brand-beige/40">Navegação</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-beige/55 hover:text-brand-offwhite
                               link-underline transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: contato direto */}
          <div className="flex flex-col gap-4">
            <p className="label-small text-brand-beige/40">Fale conosco</p>
            <div className="flex flex-col gap-3">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-brand-beige/55
                           hover:text-brand-offwhite transition-colors duration-200"
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/petitcrochet"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-brand-beige/55
                           hover:text-brand-offwhite transition-colors duration-200"
              >
                <Instagram className="w-4 h-4 flex-shrink-0" />
                @petitcrochet
              </a>
              <Link
                href="/contato"
                className="flex items-center gap-2.5 text-sm text-brand-beige/55
                           hover:text-brand-offwhite transition-colors duration-200"
              >
                Enviar mensagem
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-beige/10">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3
                          text-xs text-brand-beige/30">
            <p>© {new Date().getFullYear()} Petit Crochet®. Todos os direitos reservados.</p>
            <div className="flex items-center gap-4">
              <Link href="/privacidade" className="hover:text-brand-beige/60 transition-colors">
                Políticas de Privacidade
              </Link>
              <span>·</span>
              <Link href="/termos" className="hover:text-brand-beige/60 transition-colors">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>

    </footer>
  )
}
