import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: 'Depoimento', plural: 'Depoimentos' },
  admin: {
    useAsTitle: 'authorName',
    group: 'Conteúdo',
    description: 'Depoimentos de clientes exibidos na home.',
    defaultColumns: ['authorName', 'city', 'rating', 'order', '_status'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'text',
      type: 'textarea',
      label: 'Texto do depoimento',
      required: true,
    },
    {
      name: 'authorName',
      type: 'text',
      label: 'Nome do autor',
      required: true,
    },
    {
      name: 'city',
      type: 'text',
      label: 'Cidade / Estado',
      required: true,
      admin: {
        description: 'Ex: Recife, PE',
      },
    },
    {
      name: 'rating',
      type: 'number',
      label: 'Avaliação (estrelas)',
      min: 1,
      max: 5,
      admin: {
        description: 'De 1 a 5 estrelas. Deixe vazio para não exibir.',
        position: 'sidebar',
      },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      label: 'Foto do autor',
      admin: {
        description: 'Foto opcional do cliente.',
        position: 'sidebar',
      },
    },
    {
      name: 'order',
      type: 'number',
      label: 'Ordem de exibição',
      defaultValue: 0,
      admin: {
        description: 'Menor número = aparece primeiro.',
        position: 'sidebar',
      },
    },
  ],
}
