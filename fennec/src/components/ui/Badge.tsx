import { type HTMLAttributes, forwardRef } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn.ts';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-lg font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]',
        brand: 'bg-[var(--brand)]/10 text-[var(--brand)]',
        success: 'bg-[var(--success)]/10 text-[var(--success)]',
        error: 'bg-[var(--error)]/10 text-[var(--error)]',
        outline: 'border border-[var(--border-strong)] text-[var(--text-secondary)]',
      },
      size: {
        sm: 'px-2 py-0.5 text-[10px]',
        md: 'px-2.5 py-1 text-xs',
        lg: 'px-3 py-1.5 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant, size, className }))}
      {...props}
    />
  )
);

Badge.displayName = 'Badge';
export { Badge, badgeVariants };
