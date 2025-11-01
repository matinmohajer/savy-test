/**
 * Content Constants - Page titles, headings, descriptions, and body text
 * Centralized for content management and i18n preparation
 */

export const CONTENT = {
  APP: {
    TITLE: 'List Manager',
    DESCRIPTION: 'A production-quality list management interface',
  },
  HEADER: {
    TITLE: 'List Manager',
  },
  EMPTY_STATE: {
    TITLE: 'No items yet',
    DESCRIPTION: 'Get started by creating your first item.',
  },
  MODAL: {
    CREATE_TITLE: 'Create Item',
    EDIT_TITLE: 'Edit Item',
  },
  FORM: {
    LABELS: {
      TITLE: 'Title',
      SUBTITLE: 'Subtitle',
    },
    PLACEHOLDERS: {
      TITLE: 'Enter title',
      SUBTITLE: 'Enter subtitle (optional)',
    },
    HELP_TEXT: {
      TITLE: '1-80 characters',
      SUBTITLE: 'Optional, up to 160 characters',
    },
  },
  ITEM_CARD: {
    DATE_LABEL: 'Date Created',
  },
  ARIA_LABELS: {
    CREATE_ITEM: 'Create new item',
    EDIT_ITEM: 'Edit {title}',
    DELETE_ITEM: 'Delete {title}',
    CLOSE_ALERT: 'Close alert',
    CLOSE_MODAL: 'Close modal',
  },
} as const;

