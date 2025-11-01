/**
 * Alert component
 * Reusable alert/notification component for success, error, warning, info messages
 */

import { ReactNode } from 'react';

type AlertVariant = 'success' | 'error' | 'warning' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  onClose?: () => void;
}

const variantClasses: Record<AlertVariant, { container: string; text: string }> = {
  success: {
    container: 'bg-success-50 border-success-200',
    text: 'text-success-800',
  },
  error: {
    container: 'bg-danger-50 border-danger-200',
    text: 'text-danger-600',
  },
  warning: {
    container: 'bg-neutral-50 border-neutral-300',
    text: 'text-neutral-900',
  },
  info: {
    container: 'bg-primary-50 border-primary-500',
    text: 'text-primary-600',
  },
};

export function Alert({ variant = 'info', title, children, onClose }: AlertProps) {
  const { container, text } = variantClasses[variant];

  return (
    <div
      className={`rounded-lg p-4 border ${container}`}
      role={variant === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          {title && (
            <h3 className={`text-sm font-semibold ${text} mb-1`}>{title}</h3>
          )}
          <div className={`text-sm ${title ? '' : 'font-medium'} ${text}`}>
            {children}
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={`${text} hover:opacity-70 transition-opacity`}
            aria-label="Close alert"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

