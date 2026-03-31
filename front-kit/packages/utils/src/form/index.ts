/**
 * Form Module
 * Wrapper around react-hook-form with zod validation
 */

import { useForm as useHookForm, UseFormProps, UseFormReturn } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z, ZodType } from 'zod'

// Re-export react-hook-form
export { useForm as useHookForm, Controller, FormProvider, useFormContext } from 'react-hook-form'
export type { UseFormProps, UseFormReturn, FieldErrors, FieldError } from 'react-hook-form'

// Re-export zod
export { z } from 'zod'
export type { ZodType } from 'zod'

/**
 * Enhanced useForm with automatic zod validation
 */
export const useForm = <TSchema extends ZodType<any, any, any>>(
  schema: TSchema,
  options?: Omit<UseFormProps<z.infer<TSchema>>, 'resolver'>
): UseFormReturn<z.infer<TSchema>> => {
  return useHookForm<z.infer<TSchema>>({
    resolver: zodResolver(schema),
    ...options,
  })
}

/**
 * Form field validation helper
 */
export const getFieldError = (
  errors: any,
  fieldName: string
): string | undefined => {
  const keys = fieldName.split('.')
  let error = errors

  for (const key of keys) {
    if (!error) return undefined
    error = error[key]
  }

  return error?.message
}
