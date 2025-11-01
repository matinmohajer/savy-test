/**
 * FormField - Shared form field wrapper
 * DRY: Eliminates duplication between Input and Textarea components
 * SRP: Handles only field label, error, and helper text rendering
 */

import { ReactNode } from 'react';
import { slugify } from '@/lib/utils';

interface FormFieldProps {
  label?: string;
  error?: string;
  helperText?: string;
  id?: string;
  required?: boolean;
  children: (fieldId: string, ariaDescribedBy?: string) => ReactNode;
}

/**
 * Shared wrapper for form fields with label, error, and helper text
 * Follows SRP by handling only field metadata, not the input itself
 */
export function FormField({
  label,
  error,
  helperText,
  id,
  required,
  children,
}: FormFieldProps) {
  // Generate consistent IDs
  const fieldId = id || `field-${slugify(label || 'input')}`;
  const errorId = error ? `${fieldId}-error` : undefined;
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  
  // Build aria-describedby
  const ariaDescribedBy = [errorId, helperId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-text-secondary mb-1"
        >
          {label}
          {required && <span className="text-danger-600 ml-1">*</span>}
        </label>
      )}
      
      {children(fieldId, ariaDescribedBy)}
      
      {error && (
        <p id={errorId} className="mt-1 text-sm text-danger-600" role="alert">
          {error}
        </p>
      )}
      
      {helperText && !error && (
        <p id={helperId} className="mt-1 text-sm text-text-muted">
          {helperText}
        </p>
      )}
    </div>
  );
}

