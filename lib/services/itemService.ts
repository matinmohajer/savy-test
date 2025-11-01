/**
 * Item Service - Business logic layer
 * SRP: Separates business logic from UI components
 * Follows service pattern for reusability
 */

import { Item } from '../types';
import { ItemFormValues } from '../validators';

/**
 * Creates a new item from form values
 */
export function createItem(formData: ItemFormValues): Item {
  return {
    id: crypto.randomUUID(),
    title: formData.title.trim(),
    subtitle: formData.subtitle?.trim() || '',
    createdAt: new Date().toISOString(),
  };
}

/**
 * Updates an existing item with new form values
 */
export function updateItem(existingItem: Item, formData: ItemFormValues): Item {
  return {
    ...existingItem,
    title: formData.title.trim(),
    subtitle: formData.subtitle?.trim() || '',
    // Note: createdAt and id remain unchanged
  };
}

/**
 * Sorts items by creation date (newest first)
 */
export function sortItemsByDate(items: Item[]): Item[] {
  return [...items].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

/**
 * Checks if a title already exists in the items list
 * @param items - List of items to check against
 * @param title - Title to check
 * @param excludeId - Optional item ID to exclude from check (for edits)
 */
export function titleExists(
  items: Item[],
  title: string,
  excludeId?: string
): boolean {
  const normalizedTitle = title.trim().toLowerCase();
  return items.some(
    (item) =>
      item.title.toLowerCase() === normalizedTitle && item.id !== excludeId
  );
}

