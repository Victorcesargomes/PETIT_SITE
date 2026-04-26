import type { CollectionConfig } from 'payload'

export const Contacts: CollectionConfig = {
  slug: 'contacts',
  admin: {
    useAsTitle: 'name',
    group: 'Pedidos',
    description: 'Mensagens e leads recebidos pelo formulário de contato.',
    defaultColumns: ['name', 'email', 'subject', 'source', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: () => true,
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nome',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      label: 'E-mail',
      required: true,
    },
    {
      name: 'whatsapp',
      type: 'text',
      label: 'WhatsApp',
    },
    {
      name: 'subject',
      type: 'text',
      label: 'Assunto',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Mensagem',
      required: true,
    },
    {
      name: 'source',
      type: 'select',
      label: 'Origem',
      defaultValue: 'contact_form',
      options: [
        { label: 'Formulário de contato', value: 'contact_form' },
        { label: 'Formulário da home', value: 'home_form' },
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'Instagram', value: 'instagram' },
        { label: 'Outro', value: 'other' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'read',
      type: 'checkbox',
      label: 'Lido',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
  ],
  timestamps: true,
}
