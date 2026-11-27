import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind classes safely — resolves conflicts and handles conditional classes.
 * Usage: cn('px-4 py-2', isActive && 'bg-brand-600', className)
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
