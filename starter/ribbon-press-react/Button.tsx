import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--color-kf-accent)] text-[var(--color-kf-on-accent)] border border-transparent hover:bg-[var(--color-kf-accent-hover)]',
  secondary:
    'bg-[var(--color-kf-surface)] text-[var(--color-kf-ink)] border border-[var(--color-kf-border)] hover:border-[var(--color-kf-border-strong)] hover:bg-[var(--color-kf-muted-surface)]',
  ghost:
    'bg-transparent text-[var(--color-kf-muted)] border border-transparent hover:bg-[var(--color-kf-muted-surface)] hover:text-[var(--color-kf-ink)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-sm',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-kf)] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-kf-accent)] disabled:opacity-45 disabled:pointer-events-none active:scale-[0.99]';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {loading ? 'Working…' : children}
    </button>
  );
}

export interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function LinkButton({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <a className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`} {...rest}>
      {children}
    </a>
  );
}
