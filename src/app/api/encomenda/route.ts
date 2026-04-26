import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createCustomOrder } from '@/lib/payload'

const bodySchema = z.object({
  clientName: z.string().min(2).max(100),
  whatsapp: z.string().min(10).max(20),
  email: z.string().email(),
  productInterest: z.string().min(2).max(200),
  size: z.string().optional(),
  color: z.string().optional(),
  customizations: z.string().max(500).optional(),
  observations: z.string().max(500).optional(),
  desiredDeadline: z.string().optional(),
  cep: z.string().optional(),
  address: z.string().optional(),
  addressNumber: z.string().optional(),
  addressComplement: z.string().optional(),
  neighborhood: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  acceptTerms: z.boolean(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = bodySchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Dados inválidos', errors: parsed.error.flatten() },
        { status: 400 },
      )
    }

    const { acceptTerms, ...orderData } = parsed.data

    if (!acceptTerms) {
      return NextResponse.json(
        { message: 'Você deve aceitar os termos de uso.' },
        { status: 400 },
      )
    }

    await createCustomOrder({
      ...orderData,
      source: 'website',
    })

    return NextResponse.json({ success: true, message: 'Encomenda recebida com sucesso!' })
  } catch (error) {
    console.error('[API/encomenda] Error:', error)
    return NextResponse.json(
      { message: 'Erro interno. Tente novamente mais tarde.' },
      { status: 500 },
    )
  }
}
