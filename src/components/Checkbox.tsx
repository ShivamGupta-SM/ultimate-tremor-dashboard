// Tremor Checkbox [v0.1.0]
// Improvements: Reduced code duplication with shared base, variant support, JSDoc, type exports

import * as CheckboxPrimitives from "@radix-ui/react-checkbox"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusRing } from "@/lib/utils"

// Shared SVG icons as components to reduce duplication
const CheckIcon = () => (
	<svg
		aria-hidden="true"
		width="16"
		height="16"
		viewBox="0 0 16 16"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M11.2 5.59998L6.79999 9.99998L4.79999 7.99998"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="2"
		/>
	</svg>
)

const IndeterminateIcon = () => (
	<svg
		aria-hidden="true"
		width="16"
		height="16"
		viewBox="0 0 16 16"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<line
			stroke="currentColor"
			strokeLinecap="round"
			strokeWidth="2"
			x1="4"
			x2="12"
			y1="8"
			y2="8"
		/>
	</svg>
)

const ExcludeIcon = () => (
	<svg
		aria-hidden="true"
		width="16"
		height="16"
		viewBox="0 0 16 16"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M11 5L5 11M5 5L11 11"
			stroke="currentColor"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="2"
		/>
	</svg>
)

/** Checkbox variant styles using tailwind-variants */
const checkboxVariants = tv({
	base: [
		// base
		"relative inline-flex shrink-0 appearance-none items-center justify-center rounded shadow-xs outline-none ring-1 ring-inset transition duration-100 enabled:cursor-pointer",
		// text color
		"text-white dark:text-gray-50",
		// background color
		"bg-white dark:bg-gray-950",
		// ring color
		"ring-gray-300 dark:ring-gray-800",
		// disabled
		"data-[disabled]:bg-gray-100 data-[disabled]:text-gray-400 data-[disabled]:ring-gray-300",
		"data-[disabled]:dark:bg-gray-800 data-[disabled]:dark:text-gray-500 data-[disabled]:dark:ring-gray-700",
		// focus
		focusRing,
	],
	variants: {
		variant: {
			default: [
				"enabled:data-[state=checked]:bg-blue-500 enabled:data-[state=checked]:ring-0 enabled:data-[state=checked]:ring-transparent",
				"enabled:data-[state=indeterminate]:bg-blue-500 enabled:data-[state=indeterminate]:ring-0 enabled:data-[state=indeterminate]:ring-transparent",
			],
			exclude: [
				"enabled:data-[state=checked]:bg-red-500 enabled:data-[state=checked]:ring-0 enabled:data-[state=checked]:ring-transparent",
			],
		},
		size: {
			sm: "size-3.5",
			md: "size-4",
			lg: "size-5",
		},
	},
	defaultVariants: {
		variant: "default",
		size: "md",
	},
})

/**
 * Props for the Checkbox component
 */
interface CheckboxProps
	extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitives.Root>,
		VariantProps<typeof checkboxVariants> {
	/**
	 * Whether the checkbox has an error state
	 */
	hasError?: boolean
}

/**
 * Checkbox - A standard checkbox with check/indeterminate states
 *
 * @example
 * // Basic usage
 * <Checkbox checked={isChecked} onCheckedChange={setIsChecked} />
 *
 * @example
 * // With size variant
 * <Checkbox size="lg" checked={isChecked} onCheckedChange={setIsChecked} />
 *
 * @example
 * // Indeterminate state
 * <Checkbox checked="indeterminate" />
 */
const Checkbox = React.forwardRef<React.ElementRef<typeof CheckboxPrimitives.Root>, CheckboxProps>(
	({ className, checked, variant = "default", size, hasError, ...props }, forwardedRef) => {
		return (
			<CheckboxPrimitives.Root
				ref={forwardedRef}
				{...props}
				checked={checked}
				aria-invalid={hasError || undefined}
				className={cx(checkboxVariants({ variant, size }), className)}
				tremor-id="tremor-raw"
			>
				<CheckboxPrimitives.Indicator
					asChild
					className="flex size-full items-center justify-center"
				>
					{checked === "indeterminate" ? <IndeterminateIcon /> : <CheckIcon />}
				</CheckboxPrimitives.Indicator>
			</CheckboxPrimitives.Root>
		)
	}
)

Checkbox.displayName = "Checkbox"

/**
 * CheckboxExclude - A checkbox variant with X icon for exclusion/rejection
 *
 * @example
 * <CheckboxExclude checked={isExcluded} onCheckedChange={setIsExcluded} />
 */
const CheckboxExclude = React.forwardRef<
	React.ElementRef<typeof CheckboxPrimitives.Root>,
	Omit<CheckboxProps, "variant">
>(({ className, size, hasError, ...props }, forwardedRef) => {
	return (
		<CheckboxPrimitives.Root
			ref={forwardedRef}
			{...props}
			aria-invalid={hasError || undefined}
			className={cx(checkboxVariants({ variant: "exclude", size }), className)}
			tremor-id="tremor-raw"
		>
			<CheckboxPrimitives.Indicator asChild className="flex size-full items-center justify-center">
				<ExcludeIcon />
			</CheckboxPrimitives.Indicator>
		</CheckboxPrimitives.Root>
	)
})

CheckboxExclude.displayName = "CheckboxExclude"

export { Checkbox, CheckboxExclude, checkboxVariants, type CheckboxProps }
