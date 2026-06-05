import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn.ts';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--brand)] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary: 'bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)] shadow-sm',
        secondary: 'bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--border-default)]',
        outline: 'border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]',
        ghost: 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]',
        danger: 'bg-[var(--error)] text-white hover:opacity-90',
      },
      size: {
        sm: 'px-3 py-1.5 text-xs rounded-sm',
        md: 'px-5 py-2.5 text-sm rounded-md',
        lg: 'px-7 py-3.5 text-base rounded-md',
        xl: 'px-10 py-4 text-lg rounded-lg',
      },
      fullWidth: {
        true: 'w-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, fullWidth, className }))}
      {...props}
    />
  )
);

Button.displayName = 'Button';
export { Button, buttonVariants };
