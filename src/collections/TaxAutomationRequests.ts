import type { CollectionConfig } from 'payload'

export const TaxAutomationRequests: CollectionConfig = {
  slug: 'tax-automation-requests',
  admin: {
    useAsTitle: 'requestLabel',
    group: 'Automacao Fiscal',
    description: 'Solicitacoes recebidas pelo WhatsApp para Integra Contador e rotinas fiscais.',
    defaultColumns: ['requestLabel', 'requestType', 'status', 'requesterWhatsApp', 'companyDocument', 'updatedAt'],
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'requestLabel',
      type: 'text',
      label: 'Titulo',
      required: true,
      admin: {
        description: 'Titulo resumido da solicitacao para facilitar triagem no admin.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'requestType',
          type: 'select',
          label: 'Tipo de solicitacao',
          required: true,
          defaultValue: 'unknown',
          options: [
            { label: 'Situacao Fiscal', value: 'fiscal_status' },
            { label: 'Recalculo de Guia', value: 'guide_recalculation' },
            { label: 'CND', value: 'cnd' },
            { label: 'Atendimento humano', value: 'human_support' },
            { label: 'Nao identificado', value: 'unknown' },
          ],
          admin: {
            width: '50%',
          },
        },
        {
          name: 'guideType',
          type: 'select',
          label: 'Tipo de guia',
          options: [
            { label: 'DAS MEI', value: 'das_mei' },
            { label: 'DAS Simples', value: 'das_simples' },
            { label: 'DARF', value: 'darf' },
            { label: 'Outro', value: 'other' },
            { label: 'Nao informado', value: 'unknown' },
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
          name: 'status',
          type: 'select',
          label: 'Status',
          required: true,
          defaultValue: 'received',
          options: [
            { label: 'Recebido', value: 'received' },
            { label: 'Aguardando dados', value: 'awaiting_data' },
            { label: 'Processando', value: 'processing' },
            { label: 'Concluido', value: 'completed' },
            { label: 'Falhou', value: 'failed' },
            { label: 'Encaminhado para humano', value: 'handoff_required' },
          ],
          admin: {
            width: '50%',
            position: 'sidebar',
          },
        },
        {
          name: 'origin',
          type: 'select',
          label: 'Origem',
          required: true,
          defaultValue: 'whatsapp',
          options: [
            { label: 'WhatsApp', value: 'whatsapp' },
            { label: 'API interna', value: 'api' },
            { label: 'Dashboard', value: 'dashboard' },
          ],
          admin: {
            width: '50%',
            position: 'sidebar',
          },
        },
      ],
    },
    {
      name: 'client',
      type: 'relationship',
      relationTo: 'accounting-clients',
      label: 'Cliente vinculado',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'requesterName',
          type: 'text',
          label: 'Nome no WhatsApp',
          admin: {
            width: '50%',
          },
        },
        {
          name: 'requesterWhatsApp',
          type: 'text',
          label: 'WhatsApp do solicitante',
          required: true,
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
          name: 'companyDocument',
          type: 'text',
          label: 'CPF/CNPJ consultado',
          admin: {
            width: '50%',
          },
        },
        {
          name: 'requestedPeriod',
          type: 'text',
          label: 'Competencia / periodo',
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      name: 'paymentDueDate',
      type: 'text',
      label: 'Data desejada para pagamento',
    },
    {
      name: 'inboundMessage',
      type: 'textarea',
      label: 'Mensagem recebida',
      required: true,
    },
    {
      name: 'aiSummary',
      type: 'textarea',
      label: 'Resumo da IA',
    },
    {
      name: 'aiConfidence',
      type: 'number',
      label: 'Confianca da classificacao',
      admin: {
        step: 0.01,
      },
    },
    {
      name: 'missingFields',
      type: 'json',
      label: 'Campos pendentes',
    },
    {
      name: 'protocol',
      type: 'text',
      label: 'Protocolo Serpro',
    },
    {
      name: 'resultSummary',
      type: 'textarea',
      label: 'Resumo do resultado',
    },
    {
      name: 'handoffReason',
      type: 'textarea',
      label: 'Motivo do encaminhamento humano',
    },
    {
      name: 'lastError',
      type: 'textarea',
      label: 'Ultimo erro',
    },
    {
      type: 'collapsible',
      label: 'Payloads tecnicos',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'rawRequest',
          type: 'json',
          label: 'Payload enviado',
        },
        {
          name: 'rawResponse',
          type: 'json',
          label: 'Payload recebido',
        },
      ],
    },
  ],
  timestamps: true,
}
