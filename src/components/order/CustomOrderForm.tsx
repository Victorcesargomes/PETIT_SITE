'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { customOrderSchema, type CustomOrderFormData } from '@/lib/validations'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

export function CustomOrderForm() {
  const searchParams = useSearchParams()
  const defaultProduct = searchParams.get('produto') || ''

  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CustomOrderFormData>({
    resolver: zodResolver(customOrderSchema),
    defaultValues: {
      productInterest: defaultProduct,
      acceptTerms: false,
    },
  })

  const onSubmit = async (data: CustomOrderFormData) => {
    setServerError(null)
    try {
      const response = await fetch('/api/encomenda', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.message || 'Erro ao enviar pedido')
      }

      setSubmitted(true)
      reset()
    } catch (err: any) {
      setServerError(err.message || 'Ocorreu um erro. Tente novamente.')
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-brand-cream border border-brand-sand rounded-sm p-10 text-center"
      >
        <div className="w-14 h-14 rounded-full bg-brand-beige/40 border border-brand-linen flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-7 h-7 text-brand-navy" />
        </div>
        <h2 className="font-serif text-2xl font-medium text-primary mb-3">
          Encomenda recebida!
        </h2>
        <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
          Obrigada pelo seu interesse! Nossa equipe analisará sua encomenda e entrará em contato
          em até <strong>48 horas úteis</strong> para alinhar todos os detalhes.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-7 label-small text-brand-taupe hover:text-primary transition-colors"
        >
          Enviar outra encomenda
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-7">
      {/* Section: Dados pessoais */}
      <div>
        <p className="label-small text-brand-taupe mb-4">Seus dados</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nome completo *"
            placeholder="Seu nome"
            error={errors.clientName?.message}
            {...register('clientName')}
          />
          <Input
            label="WhatsApp *"
            placeholder="(11) 99999-9999"
            type="tel"
            error={errors.whatsapp?.message}
            {...register('whatsapp')}
          />
          <div className="sm:col-span-2">
            <Input
              label="E-mail *"
              placeholder="seu@email.com"
              type="email"
              error={errors.email?.message}
              {...register('email')}
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-brand-sand" />

      {/* Section: Detalhes da encomenda */}
      <div>
        <p className="label-small text-brand-taupe mb-4">Detalhes da peça</p>
        <div className="flex flex-col gap-4">
          <Input
            label="Produto de interesse *"
            placeholder="Ex: Top Aura, Vestido Essência, criação livre..."
            error={errors.productInterest?.message}
            {...register('productInterest')}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Tamanho desejado"
              placeholder="PP, P, M, G, GG, Único..."
              {...register('size')}
            />
            <Input
              label="Cor desejada"
              placeholder="Ex: off-white, areia, azul marinho..."
              {...register('color')}
            />
          </div>
          <Textarea
            label="Personalizações"
            placeholder="Descreva qualquer detalhe personalizado: comprimento, acabamento, estilo..."
            rows={3}
            error={errors.customizations?.message}
            {...register('customizations')}
          />
          <Textarea
            label="Observações adicionais"
            placeholder="Qualquer informação adicional relevante para sua encomenda..."
            rows={2}
            error={errors.observations?.message}
            {...register('observations')}
          />
          <Input
            label="Prazo desejado"
            placeholder="Ex: próximos 30 dias, para o dia 15/12, sem urgência..."
            {...register('desiredDeadline')}
          />
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-brand-sand" />

      {/* Section: Endereço para entrega */}
      <div>
        <p className="label-small text-brand-taupe mb-1">Endereço para entrega</p>
        <p className="text-xs text-muted-foreground mb-4">
          Opcional — preencha se quiser nos informar o endereço de entrega desde já.
        </p>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="CEP"
              placeholder="00000-000"
              error={errors.cep?.message}
              {...register('cep')}
            />
            <div className="sm:col-span-2">
              <Input
                label="Rua / Logradouro"
                placeholder="Rua das Flores"
                {...register('address')}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Input
              label="Número"
              placeholder="123"
              {...register('addressNumber')}
            />
            <div className="sm:col-span-2">
              <Input
                label="Complemento"
                placeholder="Apto 42, Casa B..."
                {...register('addressComplement')}
              />
            </div>
            <Input
              label="Bairro"
              placeholder="Centro"
              {...register('neighborhood')}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <Input
                label="Cidade"
                placeholder="São Paulo"
                {...register('city')}
              />
            </div>
            <Input
              label="Estado (UF)"
              placeholder="SP"
              maxLength={2}
              {...register('state')}
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-brand-sand" />

      {/* Terms */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            className="mt-0.5 w-4 h-4 rounded-sm border-input accent-primary cursor-pointer"
            {...register('acceptTerms')}
          />
          <span className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
            Li e aceito os{' '}
            <a href="/termos" className="text-primary underline underline-offset-2">
              Termos de Uso
            </a>{' '}
            e a{' '}
            <a href="/privacidade" className="text-primary underline underline-offset-2">
              Política de Privacidade
            </a>
            . Autorizo o contato por WhatsApp e e-mail.
          </span>
        </label>
        {errors.acceptTerms && (
          <p className="text-xs text-destructive mt-1.5 ml-7">{errors.acceptTerms.message}</p>
        )}
      </div>

      {/* Server error */}
      <AnimatePresence>
        {serverError && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-destructive/10 border border-destructive/20 rounded-sm px-4 py-3"
          >
            <p className="text-sm text-destructive">{serverError}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <Button
        type="submit"
        variant="brand-primary"
        size="lg"
        disabled={isSubmitting}
        className="self-start"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Enviando...
          </>
        ) : (
          'Enviar Encomenda'
        )}
      </Button>

      <p className="text-xs text-muted-foreground">
        * Campos obrigatórios. Responderemos em até 48 horas úteis.
      </p>
    </form>
  )
}
