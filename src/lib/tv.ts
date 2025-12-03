// Tailwind Variants wrapper with custom tailwind-merge config
import { createTV } from "tailwind-variants"

export type { ClassValue, VariantProps } from "tailwind-variants"

import { twMergeConfig } from "@/lib/cn"

/**
 * Customized Tailwind Variants instance
 * Uses extended tailwind-merge config to properly handle custom design tokens
 *
 * @example
 * const button = tv({
 *   base: 'px-4 py-2 rounded-lg',
 *   variants: {
 *     color: {
 *       primary: 'bg-blue-500 text-white',
 *       secondary: 'bg-gray-200 text-gray-900',
 *     },
 *     size: {
 *       sm: 'text-sm',
 *       lg: 'text-lg',
 *     },
 *   },
 *   defaultVariants: {
 *     color: 'primary',
 *     size: 'sm',
 *   },
 * })
 */
export const tv = createTV({
	twMergeConfig,
})
