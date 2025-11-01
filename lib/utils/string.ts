/**
 * String utilities
 * Helper functions for string manipulation and formatting
 */

/**
 * Interpolates a template string with values
 * @example interpolate("Hello {name}", { name: "World" }) => "Hello World"
 */
export function interpolate(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    return key in values ? String(values[key]) : match;
  });
}

/**
 * Generates a slug from a string (lowercase, hyphenated)
 * @example slugify("Hello World") => "hello-world"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');
}

/**
 * Truncates a string to a maximum length
 */
export function truncate(text: string, maxLength: number, suffix = '...'): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - suffix.length) + suffix;
}

/**
 * Normalizes a string for comparison (lowercase, trimmed)
 */
export function normalize(text: string): string {
  return text.trim().toLowerCase();
}

