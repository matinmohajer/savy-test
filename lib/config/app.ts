/**
 * Application configuration
 * Centralized config for magic numbers, timeouts, limits, etc.
 */

export const APP_CONFIG = {
  /**
   * UI Configuration
   */
  UI: {
    /** Duration for success message display (ms) */
    SUCCESS_MESSAGE_DURATION: 3000,
    
    /** Duration for modal focus animation (ms) */
    MODAL_FOCUS_DELAY: 100,
    
    /** Default modal size */
    DEFAULT_MODAL_SIZE: 'md' as const,
  },

  /**
   * Storage Configuration
   */
  STORAGE: {
    /** localStorage key for items */
    ITEMS_KEY: 'savvytech-items:v1',
    
    /** Version for future migrations */
    VERSION: 1,
  },

  /**
   * Validation Limits
   */
  LIMITS: {
    /** Maximum title length */
    TITLE_MAX: 80,
    
    /** Minimum title length */
    TITLE_MIN: 1,
    
    /** Maximum subtitle length */
    SUBTITLE_MAX: 160,
  },

  /**
   * Feature Flags
   */
  FEATURES: {
    /** Enable duplicate title checking */
    DUPLICATE_CHECK: true,
    
    /** Enable confirmation dialogs */
    CONFIRM_DELETE: true,
  },
} as const;

