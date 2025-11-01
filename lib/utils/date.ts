/**
 * Date utilities
 * Helper functions for date formatting and manipulation
 */

import { format as dateFnsFormat, isValid, parseISO } from 'date-fns';

/**
 * Default date format for the application
 */
const DEFAULT_DATE_FORMAT = 'MMM dd, yyyy, HH:mm';

/**
 * Formats a date string or Date object
 * @param date - Date to format (ISO string or Date object)
 * @param formatStr - Format string (defaults to app format)
 * @returns Formatted date string or fallback for invalid dates
 */
export function formatDate(
  date: string | Date,
  formatStr: string = DEFAULT_DATE_FORMAT
): string {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    
    if (!isValid(dateObj)) {
      return 'Invalid date';
    }
    
    return dateFnsFormat(dateObj, formatStr);
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid date';
  }
}

/**
 * Formats a date for display in item cards
 */
export function formatItemDate(date: string | Date): string {
  return formatDate(date, DEFAULT_DATE_FORMAT);
}

