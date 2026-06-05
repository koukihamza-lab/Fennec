import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/cn.ts';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: 'default' | 'alt' | 'warm' | 'dark';
}

const variants = {
  default: '',
  alt: 'bg-[var(--bg-secondary)]',
  warm: 'bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-secondary)]/50 to-[var(--bg-primary)]',
  dark: 'bg-[var(--bg-secondary)] text-[var(--text-primary)]',
};

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = 'default', children, ...props }, ref) => (
    <section
      ref={ref}
      className={cn('py-16 md:py-24', variants[variant], className)}
      {...props}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  )
);

Section.displayName = 'Section';

export { Section };
