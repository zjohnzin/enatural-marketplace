import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-green-100 text-green-800',
        organic: 'bg-green-100 text-green-800',
        sale: 'bg-terracotta text-white',
        bestseller: 'bg-earth-600 text-white',
        category: 'bg-cream-dark text-earth-700 border border-earth-300',
        outline: 'border border-green-300 text-green-700 bg-transparent',
        croBestseller: 'bg-terracotta text-white font-semibold shadow-sm',
        croChoice: 'bg-earth-500 text-white font-semibold shadow-sm',
        croNew: 'bg-green-600 text-white font-semibold shadow-sm',
        croOffer: 'bg-red-600 text-white font-semibold shadow-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
