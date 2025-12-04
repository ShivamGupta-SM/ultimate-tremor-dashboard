// Tremor Badge [v0.1.0]
// Improvements: Better accessibility with role="status", size variants, JSDoc documentation

import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const badgeVariants = tv({
	base: cx(
		"inline-flex items-center justify-center gap-x-1 whitespace-nowrap rounded-md font-medium leading-none ring-1 ring-inset"
	),
	variants: {
		variant: {
			default: [
				"bg-blue-50 text-blue-900 ring-blue-500/30",
				"dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/30",
			],
			neutral: [
				"bg-gray-50 text-gray-900 ring-gray-500/30",
				"dark:bg-gray-400/10 dark:text-gray-400 dark:ring-gray-400/20",
			],
			success: [
				"bg-emerald-50 text-emerald-900 ring-emerald-600/30",
				"dark:bg-emerald-400/10 dark:text-emerald-400 dark:ring-emerald-400/20",
			],
			error: [
				"bg-red-50 text-red-900 ring-red-600/20",
				"dark:bg-red-400/10 dark:text-red-400 dark:ring-red-400/20",
			],
			warning: [
				"bg-yellow-50 text-yellow-900 ring-yellow-600/30",
				"dark:bg-yellow-400/10 dark:text-yellow-500 dark:ring-yellow-400/20",
			],
		},
		size: {
			sm: "h-5 px-1.5 text-xs",
			md: "h-6 px-2 text-xs",
			lg: "h-7 px-2.5 text-sm",
		},
	},
	defaultVariants: {
		variant: "default",
		size: "md",
	},
})

/**
 * Props for the Badge component
 */
interface BadgeProps
	extends React.ComponentPropsWithoutRef<"span">,
		VariantProps<typeof badgeVariants> {
	/**
	 * Whether the badge represents a live status that should be announced to screen readers
	 * @default false
	 */
	isLive?: boolean
}

/**
 * Badge - A small status indicator with semantic variants
 *
 * @example
 * // Basic usage
 * <Badge variant="success">Active</Badge>
 *
 * @example
 * // With size variant
 * <Badge variant="error" size="lg">Critical</Badge>
 *
 * @example
 * // As a live status (announced to screen readers)
 * <Badge variant="warning" isLive>Processing...</Badge>
 */
const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
	({ className, variant, size, isLive = false, ...props }: BadgeProps, forwardedRef) => {
		return (
			<span
				ref={forwardedRef}
				role="status"
				aria-live={isLive ? "polite" : undefined}
				className={cx(badgeVariants({ variant, size }), className)}
				tremor-id="tremor-raw"
				{...props}
			/>
		)
	}
)

Badge.displayName = "Badge"

export { Badge, badgeVariants, type BadgeProps }
