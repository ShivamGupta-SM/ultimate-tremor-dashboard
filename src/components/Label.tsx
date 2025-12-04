// Tremor Label [v0.1.0]
// Improvements: JSDoc documentation, type exports, error state support

import * as LabelPrimitives from "@radix-ui/react-label"
import React from "react"

import { cx } from "@/lib/utils"

/**
 * Props for the Label component
 */
interface LabelProps extends React.ComponentPropsWithoutRef<typeof LabelPrimitives.Root> {
	/** Whether the associated input is disabled */
	disabled?: boolean
	/** Whether the associated input has an error */
	hasError?: boolean
}

/**
 * Label - An accessible label component for form elements
 *
 * @example
 * // Basic usage
 * <Label htmlFor="email">Email</Label>
 * <Input id="email" type="email" />
 *
 * @example
 * // With error state
 * <Label htmlFor="email" hasError>Email (required)</Label>
 * <Input id="email" type="email" hasError />
 *
 * @example
 * // Disabled state
 * <Label htmlFor="disabled-input" disabled>Disabled Field</Label>
 * <Input id="disabled-input" disabled />
 */
const Label = React.forwardRef<React.ElementRef<typeof LabelPrimitives.Root>, LabelProps>(
	({ className, disabled, hasError, ...props }, forwardedRef) => (
		<LabelPrimitives.Root
			ref={forwardedRef}
			className={cx(
				// base
				"text-sm leading-none",
				// text color
				"text-gray-900 dark:text-gray-50",
				// disabled
				{
					"text-gray-400 dark:text-gray-600": disabled,
				},
				// error state
				{
					"text-red-600 dark:text-red-500": hasError,
				},
				className
			)}
			aria-disabled={disabled}
			tremor-id="tremor-raw"
			{...props}
		/>
	)
)

Label.displayName = "Label"

export { Label, type LabelProps }
