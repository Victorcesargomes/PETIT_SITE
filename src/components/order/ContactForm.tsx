'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { contactSchema, type ContactFormData } from '@/lib/validations'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } =
    useForm<ContactFormData>({ resolver: zodResolver(contactSchema) })

  const onSubmit = async (data: ContactFormData) => {
    setServerError(null)
    try {
      const res = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error((await res.json()).message)
      setSubmitted(true)
      reset()
    } catch (err: any) {
      setServerError(err.message || 'Erro ao enviar. Tente novamente.')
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
        <h2 className="font-serif text-xl font-medium text-primary mb-2">Mensagem enviada!</h2>
        <p className="text-muted-foreground text-sm">Retornaremos em breve. Obrigada pelo contato!</p>
        <button onClick={() => setSubmitted(false)} className="mt-6 label-small text-brand-taupe hover:text-primary transition-colors">
          Enviar outra mensagem
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Nome *" placeholder="Seu nome" error={errors.name?.message} {...register('name')} />
        <Input label="E-mail *" type="email" placeholder="seu@email.com" error={errors.email?.message} {...register('email')} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="WhatsApp" placeholder="(11) 99999-9999" {...register('whatsapp')} />
        <Input label="Assunto *" placeholder="Qual o assunto?" error={errors.subject?.message} {...register('subject')} />
      </div>
      <Textarea label="Mensagem *" placeholder="Escreva sua mensagem..." rows={4} error={errors.message?.message} {...register('message')} />

      <AnimatePresence>
        {serverError && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="bg-destructive/10 border border-destructive/20 rounded-sm px-4 py-3">
            <p className="text-sm text-destructive">{serverError}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <Button type="submit" variant="brand-primary" size="lg" disabled={isSubmitting} className="self-start">
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" />Enviando...</> : 'Enviar Mensagem'}
      </Button>
    </form>
  )
}
