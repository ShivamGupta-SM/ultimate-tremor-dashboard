// Tremor RadioGroup [v0.1.0]
// Improvements: JSDoc documentation, type exports, RadioGroupIndicator export

import * as RadioGroupPrimitives from "@radix-ui/react-radio-group"
import React from "react"

import { cx, focusRing } from "@/lib/utils"

/**
 * Props for the RadioGroup component
 */
type RadioGroupProps = React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Root>

/**
 * Props for the RadioGroupItem component
 */
type RadioGroupItemProps = React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Item>

/**
 * Props for the RadioGroupIndicator component
 */
type RadioGroupIndicatorProps = React.ComponentPropsWithoutRef<
	typeof RadioGroupPrimitives.Indicator
>

/**
 * RadioGroup - A set of checkable buttons where only one can be checked at a time
 *
 * @example
 * <RadioGroup defaultValue="option1">
 *   <div className="flex items-center gap-2">
 *     <RadioGroupItem value="option1" id="option1" />
 *     <Label htmlFor="option1">Option 1</Label>
 *   </div>
 *   <div className="flex items-center gap-2">
 *     <RadioGroupItem value="option2" id="option2" />
 *     <Label htmlFor="option2">Option 2</Label>
 *   </div>
 * </RadioGroup>
 */
const RadioGroup = React.forwardRef<
	React.ElementRef<typeof RadioGroupPrimitives.Root>,
	React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Root>
>(({ className, ...props }, forwardedRef) => {
	return (
		<RadioGroupPrimitives.Root
			ref={forwardedRef}
			className={cx("grid gap-2", className)}
			tremor-id="tremor-raw"
			{...props}
		/>
	)
})

RadioGroup.displayName = "RadioGroup"

const RadioGroupIndicator = React.forwardRef<
	React.ElementRef<typeof RadioGroupPrimitives.Indicator>,
	React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Indicator>
>(({ className, ...props }, forwardedRef) => {
	return (
		<RadioGroupPrimitives.Indicator
			ref={forwardedRef}
			className={cx("flex items-center justify-center", className)}
			{...props}
		>
			<div
				className={cx(
					// base
					"size-1.5 shrink-0 rounded-full",
					// indicator
					"bg-white",
					// disabled
					"group-data-[disabled]:bg-gray-400 group-data-[disabled]:dark:bg-gray-500"
				)}
			/>
		</RadioGroupPrimitives.Indicator>
	)
})

RadioGroupIndicator.displayName = "RadioGroupIndicator"

const RadioGroupItem = React.forwardRef<
	React.ElementRef<typeof RadioGroupPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Item>
>(({ className, ...props }, forwardedRef) => {
	return (
		<RadioGroupPrimitives.Item
			ref={forwardedRef}
			className={cx(
				"group relative flex size-4 appearance-none items-center justify-center outline-none",
				className
			)}
			{...props}
		>
			<div
				className={cx(
					// base
					"flex size-4 shrink-0 items-center justify-center rounded-full border shadow-xs",
					// border color
					"border-gray-300 dark:border-gray-800",
					// background color
					"bg-white dark:bg-gray-950",
					// checked
					"group-data-[state=checked]:border-0 group-data-[state=checked]:border-transparent group-data-[state=checked]:bg-blue-500",
					// disabled
					"group-data-[disabled]:border",
					"group-data-[disabled]:border-gray-300 group-data-[disabled]:bg-gray-100 group-data-[disabled]:text-gray-400",
					"group-data-[disabled]:dark:border-gray-700 group-data-[disabled]:dark:bg-gray-800",
					// focus
					focusRing
				)}
			>
				<RadioGroupIndicator />
			</div>
		</RadioGroupPrimitives.Item>
	)
})

RadioGroupItem.displayName = "RadioGroupItem"

export {
	RadioGroup,
	RadioGroupIndicator,
	RadioGroupItem,
	type RadioGroupIndicatorProps,
	type RadioGroupItemProps,
	type RadioGroupProps,
}
