import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    group: 'Catálogo',
    description: 'Produtos do catálogo PetitCrochet.',
    defaultColumns: ['name', 'collection', 'category', 'status', 'stockQuantity', 'featured', 'active'],
    preview: (doc) => {
      return `${process.env.NEXT_PUBLIC_SERVER_URL}/catalogo/${doc.slug}`
    },
  },
  access: {
    read: () => true,
  },
  fields: [
    // === IDENTIDADE ===
    {
      name: 'name',
      type: 'text',
      label: 'Nome do produto',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      label: 'Slug',
      required: true,
      unique: true,
      admin: {
        description: 'Identificador para URL (ex: top-aura, vestido-essencia)',
      },
    },
    {
      name: 'sku',
      type: 'text',
      label: 'SKU',
      admin: {
        description: 'Código interno do produto',
        position: 'sidebar',
      },
    },

    // === DESCRIÇÕES ===
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Conteúdo',
          fields: [
            {
              name: 'shortDescription',
              type: 'textarea',
              label: 'Descrição curta',
              required: true,
              admin: {
                description: 'Exibida nos cards do catálogo (máx. 160 caracteres)',
              },
            },
            {
              name: 'longDescription',
              type: 'richText',
              label: 'Descrição completa',
            },
            {
              name: 'materials',
              type: 'array',
              label: 'Materiais',
              fields: [
                {
                  name: 'material',
                  type: 'text',
                  label: 'Material',
                  required: true,
                },
              ],
            },
            {
              name: 'careInstructions',
              type: 'textarea',
              label: 'Cuidados e lavagem',
            },
          ],
        },
        {
          label: 'Imagens',
          fields: [
            {
              name: 'images',
              type: 'array',
              label: 'Galeria de imagens',
              minRows: 1,
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
                {
                  name: 'altText',
                  type: 'text',
                  label: 'Texto alternativo',
                },
              ],
            },
          ],
        },
        {
          label: 'Variações',
          fields: [
            {
              name: 'availableColors',
              type: 'array',
              label: 'Cores disponíveis',
              fields: [
                {
                  name: 'colorName',
                  type: 'text',
                  label: 'Nome da cor',
                  required: true,
                },
                {
                  name: 'colorHex',
                  type: 'text',
                  label: 'Código hex',
                  admin: {
                    description: 'Ex: #F5E6D3',
                  },
                },
              ],
            },
            {
              name: 'availableSizes',
              type: 'array',
              label: 'Tamanhos disponíveis',
              fields: [
                {
                  name: 'size',
                  type: 'text',
                  label: 'Tamanho',
                  required: true,
                  admin: {
                    description: 'Ex: PP, P, M, G, GG ou Único',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'metaTitle',
              type: 'text',
              label: 'Meta título',
            },
            {
              name: 'metaDescription',
              type: 'textarea',
              label: 'Meta descrição',
            },
          ],
        },
      ],
    },

    // === RELACIONAMENTOS ===
    {
      name: 'collection',
      type: 'relationship',
      relationTo: 'collections',
      label: 'Coleção',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      label: 'Categoria',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },

    // === ESTOQUE E STATUS ===
    {
      name: 'status',
      type: 'select',
      label: 'Status de estoque',
      required: true,
      defaultValue: 'available',
      options: [
        { label: 'Disponível', value: 'available' },
        { label: 'Últimas unidades', value: 'last_units' },
        { label: 'Sob encomenda', value: 'custom_order' },
        { label: 'Indisponível', value: 'unavailable' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'stockQuantity',
      type: 'number',
      label: 'Quantidade em estoque',
      defaultValue: 0,
      min: 0,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'minimumStock',
      type: 'number',
      label: 'Estoque mínimo (alerta)',
      defaultValue: 2,
      admin: {
        position: 'sidebar',
        description: 'Abaixo deste valor, exibir "Últimas unidades"',
      },
    },
    {
      name: 'productionDays',
      type: 'number',
      label: 'Prazo de produção (dias)',
      admin: {
        position: 'sidebar',
        description: 'Para produtos sob encomenda',
      },
    },
    {
      name: 'productType',
      type: 'select',
      label: 'Tipo de produto',
      defaultValue: 'ready',
      options: [
        { label: 'Pronta entrega', value: 'ready' },
        { label: 'Sob encomenda', value: 'custom' },
        { label: 'Ambos', value: 'both' },
      ],
      admin: {
        position: 'sidebar',
      },
    },

    // === CONFIGURAÇÕES DE EXIBIÇÃO ===
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Destaque na Home',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'active',
      type: 'checkbox',
      label: 'Produto ativo',
      defaultValue: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'displayOrder',
      type: 'number',
      label: 'Ordem de exibição',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
}
