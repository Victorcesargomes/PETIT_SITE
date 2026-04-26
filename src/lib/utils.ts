import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatDateShort(date: string | Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date))
}

export function getWhatsAppLink(phone: string, message?: string): string {
  const clean = phone.replace(/\D/g, '')
  const msg = message
    ? `?text=${encodeURIComponent(message)}`
    : ''
  return `https://wa.me/${clean}${msg}`
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length).trimEnd() + '…'
}

export const productStatusMap = {
  available: { label: 'Disponível', className: 'badge-available' },
  last_units: { label: 'Últimas unidades', className: 'badge-last-units' },
  custom_order: { label: 'Sob encomenda', className: 'badge-custom-order' },
  unavailable: { label: 'Indisponível', className: 'badge-unavailable' },
} as const

export type ProductStatus = keyof typeof productStatusMap

export const orderStatusMap = {
  new:           { label: 'Novo',          color: 'bg-brand-dusk/10 text-brand-dusk' },
  analyzing:     { label: 'Em análise',    color: 'bg-brand-beige/40 text-brand-mocha' },
  approved:      { label: 'Aprovado',      color: 'bg-brand-navy/10 text-brand-navy' },
  in_production: { label: 'Em produção',   color: 'bg-brand-navy/20 text-brand-navy' },
  completed:     { label: 'Finalizado',    color: 'bg-brand-beige/30 text-brand-taupe' },
  cancelled:     { label: 'Cancelado',     color: 'bg-brand-linen/40 text-brand-stone' },
} as const

export type OrderStatus = keyof typeof orderStatusMap
