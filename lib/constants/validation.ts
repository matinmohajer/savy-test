/**
 * Validation Constants - Error messages and validation rules
 * Centralized for consistency across forms
 * Refactored to use APP_CONFIG for limits (DRY principle)
 */

import { APP_CONFIG } from '../config';

export const VALIDATION = {
  TITLE: {
    REQUIRED: 'Title is required',
    MAX_LENGTH: `Max ${APP_CONFIG.LIMITS.TITLE_MAX} characters`,
    MIN_LENGTH: `Title must be at least ${APP_CONFIG.LIMITS.TITLE_MIN} character`,
  },
  SUBTITLE: {
    MAX_LENGTH: `Max ${APP_CONFIG.LIMITS.SUBTITLE_MAX} characters`,
  },
  RULES: {
    TITLE: {
      MIN: APP_CONFIG.LIMITS.TITLE_MIN,
      MAX: APP_CONFIG.LIMITS.TITLE_MAX,
    },
    SUBTITLE: {
      MAX: APP_CONFIG.LIMITS.SUBTITLE_MAX,
    },
  },
} as const;
