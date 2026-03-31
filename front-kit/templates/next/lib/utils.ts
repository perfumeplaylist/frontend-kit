/**
 * @my-kit/utils placeholder
 *
 * This module re-exports utilities that will be provided by @my-kit/utils package.
 * All third-party imports must go through this module.
 */

// Utility functions
export { cn } from '@my-kit/utils'
export { cva } from '@my-kit/utils'

// State management
export { create } from '@my-kit/utils' // zustand
export type { StateCreator } from '@my-kit/utils'

// Form handling
export { useForm } from '@my-kit/utils' // react-hook-form
export { zodResolver } from '@my-kit/utils'
export { z } from '@my-kit/utils' // zod
export type { UseFormReturn, FieldValues } from '@my-kit/utils'

// HTTP client
export { httpClient } from '@my-kit/utils' // axios instance
export { useQuery, useMutation, useQueryClient } from '@my-kit/utils' // @tanstack/react-query
export type { UseQueryOptions, UseMutationOptions } from '@my-kit/utils'

// Authentication (next-auth v5)
export { auth, signIn, signOut } from '@my-kit/utils'
export type { Session } from '@my-kit/utils'

// Internationalization (next-intl)
export { useTranslations } from '@my-kit/utils'
export type { AbstractIntlMessages } from '@my-kit/utils'
