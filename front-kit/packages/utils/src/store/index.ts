/**
 * Store Module
 * Wrapper around zustand for state management
 */

import { create, StateCreator } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

// Re-export zustand types and functions
export { create } from 'zustand'
export type { StateCreator } from 'zustand'

/**
 * Creates a zustand store with devtools support
 */
export const createStore = <T>(
  stateCreator: StateCreator<T>,
  options?: {
    name?: string
    persist?: {
      name: string
      version?: number
    }
  }
) => {
  let store = stateCreator

  // Add persist middleware if requested
  if (options?.persist) {
    store = persist(store, {
      name: options.persist.name,
      version: options.persist.version ?? 1,
    }) as StateCreator<T>
  }

  // Add devtools in development
  if (process.env.NODE_ENV === 'development') {
    store = devtools(store, { name: options?.name ?? 'Store' }) as StateCreator<T>
  }

  return create(store)
}

// Export additional zustand utilities if needed
