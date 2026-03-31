/**
 * Class Name Utility Module
 * Combines clsx and tailwind-merge for optimal Tailwind CSS class merging
 */

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Combines class names using clsx and tailwind-merge
 *
 * @param inputs - Class names to combine (strings, objects, arrays)
 * @returns Merged and optimized class name string
 *
 * @example
 * cn('px-4 py-2', 'bg-blue-500')
 * // => 'px-4 py-2 bg-blue-500'
 *
 * cn('px-4', 'px-8')
 * // => 'px-8' (tailwind-merge removes conflicting classes)
 *
 * cn('px-4', { 'bg-red-500': true, 'text-white': false })
 * // => 'px-4 bg-red-500'
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

// Re-export types
export type { ClassValue } from 'clsx'
