/**
 * Query Module
 * Wrapper around @tanstack/react-query
 */

import {
  useQuery as useTanstackQuery,
  useMutation as useTanstackMutation,
  QueryClient,
} from '@tanstack/react-query'

import type {
  UseQueryOptions,
  UseMutationOptions,
  UseQueryResult,
  UseMutationResult,
} from '@tanstack/react-query'

// Re-export everything from @tanstack/react-query
export {
  QueryClient,
  QueryClientProvider,
  useQueryClient,
  useInfiniteQuery,
  useSuspenseQuery,
  useQueries,
} from '@tanstack/react-query'

export type {
  UseQueryOptions,
  UseMutationOptions,
  UseQueryResult,
  UseMutationResult,
  QueryKey,
  InfiniteData,
} from '@tanstack/react-query'

/**
 * Enhanced useQuery with default options
 */
export const useQuery = <
  TQueryFnData = unknown,
  TError = Error,
  TData = TQueryFnData,
  TQueryKey extends readonly unknown[] = readonly unknown[]
>(
  options: UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>
): UseQueryResult<TData, TError> => {
  return useTanstackQuery({
    staleTime: 5000,
    retry: 1,
    ...options,
  })
}

/**
 * Enhanced useMutation with default options
 */
export const useMutation = <
  TData = unknown,
  TError = Error,
  TVariables = void,
  TContext = unknown
>(
  options: UseMutationOptions<TData, TError, TVariables, TContext>
): UseMutationResult<TData, TError, TVariables, TContext> => {
  return useTanstackMutation(options)
}

/**
 * Create default QueryClient
 */
export const createQueryClient = (): QueryClient => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 0,
      },
    },
  })
}
