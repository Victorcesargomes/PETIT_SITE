import { z } from 'zod'

export const customOrderSchema = z.object({
  clientName: z
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome muito longo'),
  whatsapp: z
    .string()
    .min(10, 'WhatsApp inválido')
    .max(20, 'WhatsApp inválido')
    .regex(/^[\d\s()+\-]+$/, 'Formato inválido — use apenas números'),
  email: z.string().email('E-mail inválido'),
  productInterest: z
    .string()
    .min(2, 'Informe o produto de interesse')
    .max(200, 'Descrição muito longa'),
  size: z.string().optional(),
  color: z.string().optional(),
  customizations: z.string().max(500, 'Máximo 500 caracteres').optional(),
  observations: z.string().max(500, 'Máximo 500 caracteres').optional(),
  desiredDeadline: z.string().optional(),
  // Endereço para entrega
  cep: z
    .string()
    .regex(/^\d{5}-?\d{3}$/, 'CEP inválido — use o formato 00000-000')
    .optional()
    .or(z.literal('')),
  address: z.string().max(200).optional(),
  addressNumber: z.string().max(20).optional(),
  addressComplement: z.string().max(100).optional(),
  neighborhood: z.string().max(100).optional(),
  city: z.string().max(100).optional(),
  state: z.string().max(2).optional(),
  acceptTerms: z.boolean().refine((v) => v === true, {
    message: 'Você deve aceitar os termos para enviar o pedido',
  }),
})

export type CustomOrderFormData = z.infer<typeof customOrderSchema>

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(100, 'Nome muito longo'),
  email: z.string().email('E-mail inválido'),
  whatsapp: z.string().optional(),
  subject: z.string().min(3, 'Assunto muito curto').max(150, 'Assunto muito longo'),
  message: z
    .string()
    .min(10, 'Mensagem deve ter pelo menos 10 caracteres')
    .max(1000, 'Mensagem muito longa'),
})

export type ContactFormData = z.infer<typeof contactSchema>
