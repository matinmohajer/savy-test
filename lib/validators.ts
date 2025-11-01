/**
 * Zod validation schemas for form validation
 * Uses centralized validation constants
 */

import { z } from 'zod';
import { VALIDATION } from './constants';

export const itemFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(VALIDATION.RULES.TITLE.MIN, VALIDATION.TITLE.REQUIRED)
    .max(VALIDATION.RULES.TITLE.MAX, VALIDATION.TITLE.MAX_LENGTH),
  subtitle: z
    .string()
    .trim()
    .max(VALIDATION.RULES.SUBTITLE.MAX, VALIDATION.SUBTITLE.MAX_LENGTH)
    .optional()
    .or(z.literal('')),
});

export type ItemFormValues = z.infer<typeof itemFormSchema>;
