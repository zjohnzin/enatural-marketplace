import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-green-700 text-white shadow-sm hover:bg-green-800 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0',
        secondary:
          'bg-cream-dark text-green-900 border border-green-200 hover:bg-green-50 hover:border-green-300',
        terracotta:
          'bg-terracotta text-white shadow-sm hover:bg-terracotta-light hover:-translate-y-0.5 hover:shadow-md active:translate-y-0',
        outline:
          'border border-green-300 text-green-700 bg-transparent hover:bg-green-50 hover:border-green-400',
        ghost:
          'text-green-700 hover:bg-green-50 hover:text-green-800',
        link:
          'text-green-700 underline-offset-4 hover:underline hover:text-green-800',
      },
      size: {
        default: 'h-10 px-5 py-2 text-sm rounded-[--radius-md]',
        sm: 'h-9 px-3.5 text-xs rounded-[--radius-sm]',
        lg: 'h-12 px-8 text-base rounded-[--radius-md]',
        icon: 'h-10 w-10 rounded-[--radius-md]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
