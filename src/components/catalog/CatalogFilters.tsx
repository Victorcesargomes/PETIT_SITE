'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FilterOption {
  id: string
  name: string
  slug: string
}

interface CatalogFiltersProps {
  categories: FilterOption[]
  collections: FilterOption[]
  currentFilters: {
    category?: string
    collection?: string
    status?: string
    search?: string
  }
}

const statusOptions = [
  { label: 'Disponível', value: 'available' },
  { label: 'Últimas unidades', value: 'last_units' },
  { label: 'Sob encomenda', value: 'custom_order' },
]

export function CatalogFilters({ categories, collections, currentFilters }: CatalogFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateFilter = useCallback(
    (key: string, value: string | undefined) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) {
        params.set(key, value)
      } else {
        params.delete(key)
      }
      params.delete('page')
      router.push(`/catalogo?${params.toString()}`)
    },
    [router, searchParams],
  )

  const clearAll = () => router.push('/catalogo')

  const hasActiveFilters =
    currentFilters.category ||
    currentFilters.collection ||
    currentFilters.status ||
    currentFilters.search

  return (
    <div className="flex flex-col gap-7">
      {/* Search */}
      <div>
        <p className="label-small mb-3">Buscar</p>
        <div className="relative">
          <input
            type="text"
            placeholder="Nome da peça..."
            defaultValue={currentFilters.search || ''}
            onChange={(e) => {
              const val = e.target.value
              setTimeout(() => updateFilter('search', val || undefined), 400)
            }}
            className="w-full h-9 pl-3 pr-8 text-sm border border-input rounded-sm bg-background
                       focus:outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
          />
          {currentFilters.search && (
            <button
              onClick={() => updateFilter('search', undefined)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <div>
          <p className="label-small mb-3">Categoria</p>
          <div className="flex flex-col gap-1.5">
            <button
              onClick={() => updateFilter('category', undefined)}
              className={cn(
                'text-left text-sm px-2 py-1.5 rounded-sm transition-colors',
                !currentFilters.category
                  ? 'text-primary font-medium bg-brand-sand/30'
                  : 'text-muted-foreground hover:text-foreground hover:bg-brand-sand/20',
              )}
            >
              Todas
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() =>
                  updateFilter(
                    'category',
                    currentFilters.category === cat.slug ? undefined : cat.slug,
                  )
                }
                className={cn(
                  'text-left text-sm px-2 py-1.5 rounded-sm transition-colors',
                  currentFilters.category === cat.slug
                    ? 'text-primary font-medium bg-brand-sand/30'
                    : 'text-muted-foreground hover:text-foreground hover:bg-brand-sand/20',
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Collections */}
      {collections.length > 0 && (
        <div>
          <p className="label-small mb-3">Coleção</p>
          <div className="flex flex-col gap-1.5">
            <button
              onClick={() => updateFilter('collection', undefined)}
              className={cn(
                'text-left text-sm px-2 py-1.5 rounded-sm transition-colors',
                !currentFilters.collection
                  ? 'text-primary font-medium bg-brand-sand/30'
                  : 'text-muted-foreground hover:text-foreground hover:bg-brand-sand/20',
              )}
            >
              Todas
            </button>
            {collections.map((col) => (
              <button
                key={col.id}
                onClick={() =>
                  updateFilter(
                    'collection',
                    currentFilters.collection === col.slug ? undefined : col.slug,
                  )
                }
                className={cn(
                  'text-left text-sm px-2 py-1.5 rounded-sm transition-colors',
                  currentFilters.collection === col.slug
                    ? 'text-primary font-medium bg-brand-sand/30'
                    : 'text-muted-foreground hover:text-foreground hover:bg-brand-sand/20',
                )}
              >
                {col.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Status */}
      <div>
        <p className="label-small mb-3">Disponibilidade</p>
        <div className="flex flex-col gap-1.5">
          <button
            onClick={() => updateFilter('status', undefined)}
            className={cn(
              'text-left text-sm px-2 py-1.5 rounded-sm transition-colors',
              !currentFilters.status
                ? 'text-primary font-medium bg-brand-sand/30'
                : 'text-muted-foreground hover:text-foreground hover:bg-brand-sand/20',
            )}
          >
            Todos
          </button>
          {statusOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() =>
                updateFilter('status', currentFilters.status === opt.value ? undefined : opt.value)
              }
              className={cn(
                'text-left text-sm px-2 py-1.5 rounded-sm transition-colors',
                currentFilters.status === opt.value
                  ? 'text-primary font-medium bg-brand-sand/30'
                  : 'text-muted-foreground hover:text-foreground hover:bg-brand-sand/20',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clear filters */}
      {hasActiveFilters && (
        <button
          onClick={clearAll}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-3.5 h-3.5" />
          Limpar filtros
        </button>
      )}
    </div>
  )
}
