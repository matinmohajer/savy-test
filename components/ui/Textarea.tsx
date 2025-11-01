/**
 * Textarea component
 * Reusable textarea with consistent styling and error handling
 * Refactored to use shared FormField component (DRY principle)
 */

import { TextareaHTMLAttributes, forwardRef } from 'react';
import { FormField } from './FormField';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, id, className = '', ...props }, ref) => {
    const textareaClasses = cn(
      'block w-full rounded-lg border px-3 py-2 transition-colors resize-none',
      'bg-surface text-text-primary placeholder-neutral-400',
      'focus:outline-none focus:ring-1',
      {
        'border-danger-600 focus:border-danger-600 focus:ring-danger-600': !!error,
        'border-border focus:border-primary-500 focus:ring-primary-500': !error,
        'opacity-50 cursor-not-allowed': !!props.disabled,
      },
      className
    );

    return (
      <FormField
        label={label}
        error={error}
        helperText={helperText}
        id={id}
        required={props.required}
      >
        {(fieldId, ariaDescribedBy) => (
          <textarea
            ref={ref}
            id={fieldId}
            className={textareaClasses}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={ariaDescribedBy}
            {...props}
          />
        )}
      </FormField>
    );
  }
);

Textarea.displayName = 'Textarea';
