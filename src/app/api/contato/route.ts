import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createContact } from '@/lib/payload'

const bodySchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  whatsapp: z.string().optional(),
  subject: z.string().min(3).max(150),
  message: z.string().min(10).max(1000),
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

    await createContact({ ...parsed.data, source: 'contact_form' })

    return NextResponse.json({ success: true, message: 'Mensagem enviada com sucesso!' })
  } catch (error) {
    console.error('[API/contato] Error:', error)
    return NextResponse.json(
      { message: 'Erro interno. Tente novamente mais tarde.' },
      { status: 500 },
    )
  }
}
