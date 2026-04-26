import { Badge } from '@/components/ui/badge'
import { productStatusMap, type ProductStatus } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: ProductStatus
  className?: string
  showDot?: boolean
}

const dotColors: Record<ProductStatus, string> = {
  available:    'bg-brand-navy',
  last_units:   'bg-brand-nude',
  custom_order: 'bg-brand-dusk',
  unavailable:  'bg-brand-taupe',
}

export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  const config = productStatusMap[status]

  return (
    <Badge variant={status as any} className={cn(className)}>
      {showDot && (
        <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', dotColors[status])} />
      )}
      {config.label}
    </Badge>
  )
}
