/**
 * Safe localStorage operations for SSR-safe persistence
 * Refactored to use APP_CONFIG (DRY principle)
 */

import { Item } from './types';
import { APP_CONFIG } from './config';

/**
 * Check if we're in a browser environment
 */
const isBrowser = typeof window !== 'undefined';

/**
 * Read items from localStorage
 * @returns Array of items or empty array if none exist or error occurs
 */
export function readItems(): Item[] {
  if (!isBrowser) {
    return [];
  }

  try {
    const data = window.localStorage.getItem(APP_CONFIG.STORAGE.ITEMS_KEY);
    if (!data) {
      return [];
    }
    
    const parsed = JSON.parse(data);
    
    // Validate structure
    if (!Array.isArray(parsed)) {
      console.warn('Invalid items data structure in localStorage');
      return [];
    }
    
    return parsed;
  } catch (error) {
    console.error('Error reading items from localStorage:', error);
    return [];
  }
}

/**
 * Write items to localStorage
 * @param items - Array of items to persist
 */
export function writeItems(items: Item[]): void {
  if (!isBrowser) {
    return;
  }

  try {
    window.localStorage.setItem(
      APP_CONFIG.STORAGE.ITEMS_KEY,
      JSON.stringify(items)
    );
  } catch (error) {
    console.error('Error writing items to localStorage:', error);
    // Could implement fallback strategies here (e.g., quota exceeded)
  }
}

/**
 * Clear all items from localStorage
 */
export function clearItems(): void {
  if (!isBrowser) {
    return;
  }

  try {
    window.localStorage.removeItem(APP_CONFIG.STORAGE.ITEMS_KEY);
  } catch (error) {
    console.error('Error clearing items from localStorage:', error);
  }
}
