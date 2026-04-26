import type { CollectionConfig } from 'payload'

export const CustomOrders: CollectionConfig = {
  slug: 'custom-orders',
  admin: {
    useAsTitle: 'clientName',
    group: 'Pedidos',
    description: 'Pedidos sob encomenda recebidos.',
    defaultColumns: ['clientName', 'whatsapp', 'productInterest', 'status', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: () => true, // público pode criar (formulário do site)
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    // === DADOS DO CLIENTE ===
    {
      name: 'clientName',
      type: 'text',
      label: 'Nome do cliente',
      required: true,
    },
    {
      name: 'whatsapp',
      type: 'text',
      label: 'WhatsApp',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      label: 'E-mail',
      required: true,
    },

    // === DETALHES DA ENCOMENDA ===
    {
      name: 'productInterest',
      type: 'text',
      label: 'Produto de interesse',
      required: true,
    },
    {
      name: 'productRef',
      type: 'relationship',
      relationTo: 'products',
      label: 'Produto referência (se encontrado no catálogo)',
      admin: {
        description: 'Vinculado automaticamente se o produto existir no catálogo.',
      },
    },
    {
      name: 'size',
      type: 'text',
      label: 'Tamanho desejado',
    },
    {
      name: 'color',
      type: 'text',
      label: 'Cor desejada',
    },
    {
      name: 'customizations',
      type: 'textarea',
      label: 'Personalizações',
      admin: {
        description: 'Detalhes de customização solicitados pelo cliente.',
      },
    },
    {
      name: 'observations',
      type: 'textarea',
      label: 'Observações adicionais',
    },
    {
      name: 'desiredDeadline',
      type: 'text',
      label: 'Prazo desejado',
      admin: {
        description: 'Data ou período informado pelo cliente.',
      },
    },

    // === ENDEREÇO PARA ENTREGA ===
    {
      type: 'collapsible',
      label: 'Endereço para entrega',
      admin: {
        description: 'Preenchido pelo cliente no formulário de encomenda.',
        initCollapsed: true,
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'cep',
              type: 'text',
              label: 'CEP',
              admin: { width: '30%' },
            },
            {
              name: 'address',
              type: 'text',
              label: 'Rua / Logradouro',
              admin: { width: '70%' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'addressNumber',
              type: 'text',
              label: 'Número',
              admin: { width: '25%' },
            },
            {
              name: 'addressComplement',
              type: 'text',
              label: 'Complemento',
              admin: { width: '35%' },
            },
            {
              name: 'neighborhood',
              type: 'text',
              label: 'Bairro',
              admin: { width: '40%' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'city',
              type: 'text',
              label: 'Cidade',
              admin: { width: '70%' },
            },
            {
              name: 'state',
              type: 'text',
              label: 'Estado (UF)',
              admin: {
                width: '30%',
                description: 'Ex: SP, RJ, MG',
              },
            },
          ],
        },
      ],
    },

    // === GESTÃO INTERNA ===
    {
      name: 'status',
      type: 'select',
      label: 'Status',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'Novo', value: 'new' },
        { label: 'Em análise', value: 'analyzing' },
        { label: 'Aprovado', value: 'approved' },
        { label: 'Em produção', value: 'in_production' },
        { label: 'Finalizado', value: 'completed' },
        { label: 'Cancelado', value: 'cancelled' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      label: 'Notas internas',
      admin: {
        description: 'Visível apenas para a equipe.',
      },
    },
    {
      name: 'estimatedDelivery',
      type: 'date',
      label: 'Previsão de entrega',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'dd/MM/yyyy',
        },
      },
    },
    {
      name: 'source',
      type: 'select',
      label: 'Origem',
      defaultValue: 'website',
      options: [
        { label: 'Site', value: 'website' },
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'Instagram', value: 'instagram' },
        { label: 'Indicação', value: 'referral' },
        { label: 'Outro', value: 'other' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
}
