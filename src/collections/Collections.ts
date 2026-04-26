import type { CollectionConfig } from 'payload'

export const Collections: CollectionConfig = {
  slug: 'collections',
  admin: {
    useAsTitle: 'name',
    group: 'Catálogo',
    description: 'Coleções da marca (ex: Verão 2025, Essência, Brisa).',
    defaultColumns: ['name', 'slug', 'active', 'displayOrder', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nome da coleção',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      required: true,
      unique: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Descrição',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Imagem de capa',
      required: true,
    },
    {
      name: 'galleryImages',
      type: 'array',
      label: 'Galeria editorial',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Legenda',
        },
      ],
    },
    {
      name: 'displayOrder',
      type: 'number',
      label: 'Ordem de exibição',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Menor número = aparece primeiro',
      },
    },
    {
      name: 'active',
      type: 'checkbox',
      label: 'Ativa',
      defaultValue: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'featuredInHome',
      type: 'checkbox',
      label: 'Destacar na Home',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'season',
      type: 'text',
      label: 'Temporada',
      admin: {
        position: 'sidebar',
        description: 'Ex: Verão 2025, Inverno 2024',
      },
    },
  ],
  timestamps: true,
}
