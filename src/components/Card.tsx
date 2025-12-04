// Tremor Card [v0.1.0]
// Improvements: JSDoc documentation, role attribute, variant support

import { Slot } from "@radix-ui/react-slot"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const cardVariants = tv({
	base: [
		// base
		"relative w-full rounded-lg border p-6 text-left shadow-xs",
		// background color
		"bg-white dark:bg-[#090E1A]",
		// border color
		"border-gray-200 dark:border-gray-900",
	],
	variants: {
		variant: {
			default: "",
			outlined: "shadow-none",
			elevated: "shadow-md",
		},
	},
	defaultVariants: {
		variant: "default",
	},
})

/**
 * Props for the Card component
 */
interface CardProps
	extends React.ComponentPropsWithoutRef<"div">,
		VariantProps<typeof cardVariants> {
	/** Render as a different element using Radix Slot */
	asChild?: boolean
}

/**
 * Card - A container component for grouping related content
 *
 * @example
 * // Basic usage
 * <Card>
 *   <h3>Card Title</h3>
 *   <p>Card content goes here</p>
 * </Card>
 *
 * @example
 * // With variant
 * <Card variant="elevated">
 *   <p>Elevated card with more shadow</p>
 * </Card>
 */
const Card = React.forwardRef<HTMLDivElement, CardProps>(
	({ className, asChild, variant, ...props }, forwardedRef) => {
		const Component = asChild ? Slot : "div"
		return (
			<Component
				ref={forwardedRef}
				role="region"
				className={cx(cardVariants({ variant }), className)}
				tremor-id="tremor-raw"
				{...props}
			/>
		)
	}
)

Card.displayName = "Card"

export { Card, cardVariants, type CardProps }
