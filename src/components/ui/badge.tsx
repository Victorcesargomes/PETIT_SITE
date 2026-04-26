import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        outline: 'text-foreground',
        available:    '[background-color:rgba(9,0,68,0.08)] text-brand-navy [border-color:rgba(9,0,68,0.18)]',
        last_units:   '[background-color:rgba(235,215,180,0.40)] text-brand-mocha border-brand-linen',
        custom_order: '[background-color:rgba(26,0,112,0.08)] text-brand-dusk [border-color:rgba(26,0,112,0.18)]',
        unavailable:  '[background-color:rgba(235,215,180,0.20)] text-brand-taupe [border-color:rgba(217,196,158,0.55)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
