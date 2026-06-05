import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '../../utils/cn.ts';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-[var(--text-secondary)]"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={cn(
          'w-full px-4 py-2.5 rounded-md border bg-[var(--bg-card)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-[var(--brand)] focus:border-transparent',
          error
            ? 'border-[var(--error)] focus:ring-[var(--error)]'
            : 'border-[var(--border-default)] hover:border-[var(--border-strong)]',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-[var(--error)]">{error}</p>}
    </div>
  )
);

Input.displayName = 'Input';
export { Input };
