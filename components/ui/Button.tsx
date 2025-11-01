/**
 * Button component with variants
 * Reusable button with consistent styling and variants
 * Refactored to use cn utility 
 */

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary-600 text-white shadow-sm hover:bg-primary-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600',
  secondary:
    'bg-surface text-text-primary shadow-sm ring-1 ring-inset hover:text-black ring-neutral-300 hover:bg-neutral-50',
  danger:
    'bg-surface text-danger-600 shadow-sm ring-1 ring-inset ring-neutral-300 hover:bg-danger-50',
  ghost: 'text-text-primary hover:bg-neutral-50',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const classes = cn(
      // Base styles
      'inline-flex items-center justify-center rounded-lg font-semibold',
      'transition-colors focus-visible:outline',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      // Variant styles
      variantClasses[variant],
      // Size styles
      sizeClasses[size],
      // Full width
      { 'w-full': fullWidth },
      // Custom className
      className
    );

    return (
      <button ref={ref} className={classes} disabled={disabled} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
