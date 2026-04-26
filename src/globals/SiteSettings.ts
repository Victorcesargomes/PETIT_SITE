import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Configurações do Site',
  admin: {
    group: 'Configurações',
    description: 'Configurações gerais do site PetitCrochet.',
  },
  access: {
    read: () => true,
    update: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    // === IDENTIDADE ===
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Identidade',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              label: 'Logo principal',
            },
            {
              name: 'logoWhite',
              type: 'upload',
              relationTo: 'media',
              label: 'Logo versão branca',
            },
            {
              name: 'favicon',
              type: 'upload',
              relationTo: 'media',
              label: 'Favicon',
            },
            {
              name: 'brandDescription',
              type: 'textarea',
              label: 'Descrição da marca',
              admin: {
                description: 'Frase institucional exibida no rodapé e sobre a marca',
              },
            },
          ],
        },
        {
          label: 'Contato',
          fields: [
            {
              name: 'whatsapp',
              type: 'text',
              label: 'WhatsApp (com DDI)',
              admin: {
                description: 'Ex: 5511999999999',
              },
            },
            {
              name: 'whatsappMessage',
              type: 'text',
              label: 'Mensagem padrão WhatsApp',
              defaultValue: 'Olá! Gostaria de saber mais sobre os produtos PetitCrochet.',
            },
            {
              name: 'email',
              type: 'email',
              label: 'E-mail de contato',
            },
            {
              name: 'instagramUrl',
              type: 'text',
              label: 'Instagram (URL)',
            },
            {
              name: 'pinterestUrl',
              type: 'text',
              label: 'Pinterest (URL)',
            },
            {
              name: 'tiktokUrl',
              type: 'text',
              label: 'TikTok (URL)',
            },
          ],
        },
        {
          label: 'Home',
          fields: [
            {
              name: 'heroBanner',
              type: 'group',
              label: 'Banner principal',
              fields: [
                {
                  name: 'headline',
                  type: 'text',
                  label: 'Headline',
                  defaultValue: 'Arte que veste. Crochê que encanta.',
                },
                {
                  name: 'subheadline',
                  type: 'textarea',
                  label: 'Subheadline',
                  defaultValue: 'Peças autorais feitas à mão com o mais alto padrão de acabamento.',
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagem do hero',
                },
                {
                  name: 'imageAlt',
                  type: 'text',
                  label: 'Texto alternativo da imagem',
                },
              ],
            },
            {
              name: 'aboutSection',
              type: 'group',
              label: 'Seção "Sobre a marca" (home)',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  label: 'Título',
                  defaultValue: 'Feito com afeto. Pensado com cuidado.',
                },
                {
                  name: 'text',
                  type: 'textarea',
                  label: 'Texto',
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagem',
                },
              ],
            },
          ],
        },
        {
          label: 'Avaliações',
          fields: [
            {
              name: 'googleRating',
              type: 'number',
              label: 'Nota Google',
              defaultValue: 4.9,
              min: 0,
              max: 5,
              admin: {
                description: 'Avaliação média do Google (ex: 4.9).',
              },
            },
            {
              name: 'googleReviewCount',
              type: 'number',
              label: 'Total de avaliações Google',
              defaultValue: 47,
              min: 0,
              admin: {
                description: 'Número total de avaliações no Google.',
              },
            },
            {
              name: 'googleProfileUrl',
              type: 'text',
              label: 'URL do perfil Google',
              admin: {
                description: 'Link para o perfil do Google Meu Negócio.',
              },
            },
          ],
        },
        {
          label: 'SEO Global',
          fields: [
            {
              name: 'metaTitle',
              type: 'text',
              label: 'Meta título padrão',
              defaultValue: 'PetitCrochet — Crochê Artesanal de Alto Padrão',
            },
            {
              name: 'metaDescription',
              type: 'textarea',
              label: 'Meta descrição padrão',
              defaultValue:
                'Peças exclusivas em crochê artesanal. Catálogo premium com opções sob encomenda. Cada peça, uma obra de arte.',
            },
            {
              name: 'ogImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Imagem Open Graph padrão',
            },
          ],
        },
      ],
    },
  ],
}
