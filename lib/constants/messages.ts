/**
 * Message Constants - Success, error, and notification messages
 * Centralized for consistency and easy content updates
 */

export const MESSAGES = {
  SUCCESS: {
    ITEM_CREATED: 'Item created successfully',
    ITEM_UPDATED: 'Item updated successfully',
    ITEM_DELETED: 'Item deleted successfully',
  },
  ERROR: {
    GENERIC: 'Something went wrong. Please try again.',
    DUPLICATE_TITLE: 'An item with this title already exists',
    REQUIRED_FIELD: 'This field is required',
  },
  CONFIRMATION: {
    DELETE_ITEM: "Delete this item? This action can't be undone.",
  },
} as const;

