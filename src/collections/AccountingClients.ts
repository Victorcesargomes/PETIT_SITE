import type { CollectionConfig } from 'payload'

export const AccountingClients: CollectionConfig = {
  slug: 'accounting-clients',
  admin: {
    useAsTitle: 'displayName',
    group: 'Automacao Fiscal',
    description: 'Clientes atendidos pelo fluxo automatizado de WhatsApp e Integra Contador.',
    defaultColumns: ['displayName', 'companyDocument', 'whatsapp', 'taxRegime', 'automationEnabled'],
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'displayName',
      type: 'text',
      label: 'Nome exibido',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'companyDocument',
          type: 'text',
          label: 'CPF/CNPJ principal',
          admin: {
            width: '50%',
            description: 'Documento usado nas consultas do Integra Contador quando disponível.',
          },
        },
        {
          name: 'documentType',
          type: 'select',
          label: 'Tipo de documento',
          options: [
            { label: 'CPF', value: 'cpf' },
            { label: 'CNPJ', value: 'cnpj' },
          ],
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'whatsapp',
          type: 'text',
          label: 'WhatsApp',
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'email',
          type: 'email',
          label: 'E-mail',
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'contactName',
          type: 'text',
          label: 'Contato responsável',
          admin: {
            width: '50%',
          },
        },
        {
          name: 'taxRegime',
          type: 'select',
          label: 'Regime tributário',
          options: [
            { label: 'MEI', value: 'mei' },
            { label: 'Simples Nacional', value: 'simples_nacional' },
            { label: 'Lucro Presumido', value: 'lucro_presumido' },
            { label: 'Lucro Real', value: 'lucro_real' },
            { label: 'Outro', value: 'other' },
          ],
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Automacao habilitada',
      admin: {
        initCollapsed: false,
        description: 'Use estes campos para definir quais servicos podem ser respondidos automaticamente.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'automationEnabled',
              type: 'checkbox',
              label: 'Ativar atendimento automatizado',
              defaultValue: true,
              admin: {
                width: '33%',
              },
            },
            {
              name: 'proxyAuthorizationConfirmed',
              type: 'checkbox',
              label: 'Procuracao/Autorizacao confirmada',
              defaultValue: false,
              admin: {
                width: '33%',
                description:
                  'Marque quando o escritorio tiver autorizacao valida para consultar os dados fiscais do contribuinte.',
              },
            },
            {
              name: 'humanReviewRequired',
              type: 'checkbox',
              label: 'Sempre exigir revisao humana',
              defaultValue: false,
              admin: {
                width: '34%',
              },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'allowFiscalStatus',
              type: 'checkbox',
              label: 'Permitir situacao fiscal',
              defaultValue: true,
              admin: {
                width: '33%',
              },
            },
            {
              name: 'allowGuideRecalculation',
              type: 'checkbox',
              label: 'Permitir recalculo de guias',
              defaultValue: true,
              admin: {
                width: '33%',
              },
            },
            {
              name: 'allowCnd',
              type: 'checkbox',
              label: 'Permitir CND',
              defaultValue: true,
              admin: {
                width: '34%',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Notas internas',
    },
  ],
  timestamps: true,
}
