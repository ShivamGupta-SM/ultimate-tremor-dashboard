// Tremor Select [v0.1.0]
// Improvements: aria-invalid support, aria-describedby, JSDoc, type exports

"use client"

import * as SelectPrimitives from "@radix-ui/react-select"
import { RiArrowDownSLine, RiArrowUpSLine, RiCheckLine, RiExpandUpDownLine } from "@remixicon/react"
import { format } from "date-fns"
import React from "react"
import type { DateRange } from "react-day-picker"

import { cx, focusInput, hasErrorInput } from "@/lib/utils"

/**
 * Select - Root component for select dropdowns
 *
 * Uses a mounted check to prevent hydration mismatches with Radix UI's internal ID generation.
 */
interface SelectProps extends React.ComponentPropsWithoutRef<typeof SelectPrimitives.Root> {}

function Select({ children, ...props }: SelectProps) {
	const [mounted, setMounted] = React.useState(false)

	React.useEffect(() => {
		setMounted(true)
	}, [])

	if (!mounted) {
		return null
	}

	return <SelectPrimitives.Root {...props}>{children}</SelectPrimitives.Root>
}
Select.displayName = "Select"

const SelectGroup = SelectPrimitives.Group
SelectGroup.displayName = "SelectGroup"

const SelectValue = SelectPrimitives.Value
SelectValue.displayName = "SelectValue"

const selectTriggerStyles = [
	cx(
		// base
		"group/trigger flex w-full select-none items-center justify-between gap-2 truncate rounded-md border px-3 py-2 shadow-xs outline-none transition sm:text-sm",
		// border color
		"border-gray-300 dark:border-gray-800",
		// text color
		"text-gray-900 dark:text-gray-50",
		// placeholder
		"data-[placeholder]:text-gray-500 data-[placeholder]:dark:text-gray-500",
		// background color
		"bg-white dark:bg-gray-950",
		// hover
		"hover:bg-gray-50 hover:dark:bg-gray-950/50",
		// disabled
		"data-[disabled]:bg-gray-100 data-[disabled]:text-gray-400",
		"data-[disabled]:dark:border-gray-700 data-[disabled]:dark:bg-gray-800 data-[disabled]:dark:text-gray-500",
		focusInput,
		// aria-invalid styling for accessibility
		"aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-200",
		"aria-[invalid=true]:dark:border-red-500 aria-[invalid=true]:dark:ring-red-400/20"
	),
]

/**
 * Props for the SelectTrigger component
 */
interface SelectTriggerProps
	extends React.ComponentPropsWithoutRef<typeof SelectPrimitives.Trigger> {
	/** Whether the select has an error state */
	hasError?: boolean
	/** ID of the error message element for aria-describedby */
	errorId?: string
}

/**
 * SelectTrigger - The button that opens the select dropdown
 *
 * @example
 * <Select>
 *   <SelectTrigger hasError={!!error} errorId="select-error">
 *     <SelectValue placeholder="Select an option" />
 *   </SelectTrigger>
 *   <SelectContent>...</SelectContent>
 * </Select>
 * {error && <span id="select-error">{error}</span>}
 */
const SelectTrigger = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Trigger>,
	SelectTriggerProps
>(({ className, hasError, errorId, children, ...props }, forwardedRef) => {
	return (
		<SelectPrimitives.Trigger
			ref={forwardedRef}
			aria-invalid={hasError || undefined}
			aria-describedby={errorId}
			className={cx(selectTriggerStyles, hasError ? hasErrorInput : "", className)}
			tremor-id="tremor-raw"
			{...props}
		>
			<span className="truncate">{children}</span>
			<SelectPrimitives.Icon asChild>
				<RiExpandUpDownLine
					className={cx(
						// base
						"size-4 shrink-0",
						// text color
						"text-gray-400 dark:text-gray-600",
						// disabled
						"group-data-[disabled]/trigger:text-gray-300 group-data-[disabled]/trigger:dark:text-gray-600"
					)}
					aria-hidden="true"
				/>
			</SelectPrimitives.Icon>
		</SelectPrimitives.Trigger>
	)
})

SelectTrigger.displayName = "SelectTrigger"

const SelectScrollUpButton = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.ScrollUpButton>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.ScrollUpButton>
>(({ className, ...props }, forwardedRef) => (
	<SelectPrimitives.ScrollUpButton
		ref={forwardedRef}
		className={cx("flex cursor-default items-center justify-center py-1", className)}
		{...props}
	>
		<RiArrowUpSLine className="size-3 shrink-0" aria-hidden="true" />
	</SelectPrimitives.ScrollUpButton>
))
SelectScrollUpButton.displayName = SelectPrimitives.ScrollUpButton.displayName

const SelectScrollDownButton = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.ScrollDownButton>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.ScrollDownButton>
>(({ className, ...props }, forwardedRef) => (
	<SelectPrimitives.ScrollDownButton
		ref={forwardedRef}
		className={cx("flex cursor-default items-center justify-center py-1", className)}
		{...props}
	>
		<RiArrowDownSLine className="size-3 shrink-0" aria-hidden="true" />
	</SelectPrimitives.ScrollDownButton>
))
SelectScrollDownButton.displayName = SelectPrimitives.ScrollDownButton.displayName

const SelectContent = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Content>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Content>
>(
	(
		{ className, position = "popper", children, sideOffset = 8, collisionPadding = 10, ...props },
		forwardedRef
	) => (
		<SelectPrimitives.Portal>
			<SelectPrimitives.Content
				ref={forwardedRef}
				className={cx(
					// base
					"relative z-50 overflow-hidden rounded-md border shadow-xl shadow-black/[2.5%]",
					// widths
					"min-w-[calc(var(--radix-select-trigger-width)-2px)] max-w-[95vw]",
					// heights
					"max-h-[--radix-select-content-available-height]",
					// background color
					"bg-white dark:bg-gray-950",
					// text color
					"text-gray-900 dark:text-gray-50",
					// border color
					"border-gray-200 dark:border-gray-800",
					// transition
					"will-change-[transform,opacity]",
					// "data-[state=open]:animate-slideDownAndFade",
					"data-[state=closed]:animate-hide",
					"data-[side=bottom]:animate-slideDownAndFade data-[side=left]:animate-slideLeftAndFade data-[side=right]:animate-slideRightAndFade data-[side=top]:animate-slideUpAndFade",
					className
				)}
				sideOffset={sideOffset}
				position={position}
				collisionPadding={collisionPadding}
				{...props}
			>
				<SelectScrollUpButton />
				<SelectPrimitives.Viewport
					className={cx(
						"p-1",
						position === "popper" &&
							"h-[var(--radix-select-trigger-height)] w-full min-w-[calc(var(--radix-select-trigger-width))]"
					)}
				>
					{children}
				</SelectPrimitives.Viewport>
				<SelectScrollDownButton />
			</SelectPrimitives.Content>
		</SelectPrimitives.Portal>
	)
)

SelectContent.displayName = "SelectContent"

const SelectGroupLabel = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Label>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Label>
>(({ className, ...props }, forwardedRef) => (
	<SelectPrimitives.Label
		ref={forwardedRef}
		className={cx(
			// base
			"px-3 py-2 text-xs font-medium tracking-wide",
			// text color
			"text-gray-500 dark:text-gray-500",
			className
		)}
		{...props}
	/>
))

SelectGroupLabel.displayName = "SelectGroupLabel"

const SelectItem = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Item>
>(({ className, children, ...props }, forwardedRef) => {
	return (
		<SelectPrimitives.Item
			ref={forwardedRef}
			className={cx(
				// base
				"grid cursor-pointer grid-cols-[1fr_20px] gap-x-2 rounded px-3 py-2 outline-none transition-colors data-[state=checked]:font-semibold sm:text-sm",
				// text color
				"text-gray-900 dark:text-gray-50",
				// disabled
				"data-[disabled]:pointer-events-none data-[disabled]:text-gray-400 data-[disabled]:hover:bg-none dark:data-[disabled]:text-gray-600",
				// focus
				"focus-visible:bg-gray-100 focus-visible:dark:bg-gray-900",
				// hover
				"hover:bg-gray-100 hover:dark:bg-gray-900",
				className
			)}
			{...props}
		>
			<SelectPrimitives.ItemText className="flex-1 truncate">{children}</SelectPrimitives.ItemText>
			<SelectPrimitives.ItemIndicator>
				<RiCheckLine
					className="size-5 shrink-0 text-gray-800 dark:text-gray-200"
					aria-hidden="true"
				/>
			</SelectPrimitives.ItemIndicator>
		</SelectPrimitives.Item>
	)
})

SelectItem.displayName = "SelectItem"

const SelectItemPeriod = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Item> & {
		period?: DateRange
	}
>(({ className, children, period, ...props }, forwardedRef) => {
	const formatPeriod = (range: DateRange | undefined) => {
		if (!range || !range.from) return ""
		const from = format(range.from, "MMM d")
		const to = range.to ? format(range.to, "MMM d, yyyy") : ""
		return to ? `${from} - ${to}` : from
	}

	return (
		<SelectPrimitives.Item
			ref={forwardedRef}
			className={cx(
				// base
				"grid cursor-pointer grid-cols-[1fr_20px] gap-x-2 rounded px-3 py-2 outline-none transition-colors data-[state=checked]:font-semibold sm:text-sm",
				// text color
				"text-gray-900 dark:text-gray-50",
				// disabled
				"data-[disabled]:pointer-events-none data-[disabled]:text-gray-400 data-[disabled]:hover:bg-none dark:data-[disabled]:text-gray-600",
				// focus
				"focus-visible:bg-gray-100 focus-visible:dark:bg-gray-900",
				// hover
				"hover:bg-gray-100 hover:dark:bg-gray-900",
				className
			)}
			{...props}
		>
			<SelectPrimitives.ItemText className="flex-1 truncate">
				<span className="flex flex-col">
					<span>{children}</span>
					{period && (
						<span className="text-xs text-gray-500 dark:text-gray-500">{formatPeriod(period)}</span>
					)}
				</span>
			</SelectPrimitives.ItemText>
			<SelectPrimitives.ItemIndicator>
				<RiCheckLine
					className="size-5 shrink-0 text-gray-800 dark:text-gray-200"
					aria-hidden="true"
				/>
			</SelectPrimitives.ItemIndicator>
		</SelectPrimitives.Item>
	)
})

SelectItemPeriod.displayName = "SelectItemPeriod"

const SelectSeparator = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Separator>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Separator>
>(({ className, ...props }, forwardedRef) => (
	<SelectPrimitives.Separator
		ref={forwardedRef}
		className={cx(
			// base
			"-mx-1 my-1 h-px",
			// background color
			"bg-gray-300 dark:bg-gray-700",
			className
		)}
		{...props}
	/>
))

SelectSeparator.displayName = "SelectSeparator"

const SelectItemExtended = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Item> & {
		option?: string
		description?: string
	}
>(({ className, children, option, description, ...props }, forwardedRef) => {
	return (
		<SelectPrimitives.Item
			ref={forwardedRef}
			className={cx(
				// base
				"grid cursor-pointer grid-cols-[1fr_20px] gap-x-2 rounded px-3 py-2 outline-none transition-colors data-[state=checked]:font-semibold sm:text-sm",
				// text color
				"text-gray-900 dark:text-gray-50",
				// disabled
				"data-[disabled]:pointer-events-none data-[disabled]:text-gray-400 data-[disabled]:hover:bg-none dark:data-[disabled]:text-gray-600",
				// focus
				"focus-visible:bg-gray-100 focus-visible:dark:bg-gray-900",
				// hover
				"hover:bg-gray-100 hover:dark:bg-gray-900",
				className
			)}
			{...props}
		>
			<SelectPrimitives.ItemText className="flex-1 truncate">
				<span className="flex flex-col">
					<span>{option || children}</span>
					{description && (
						<span className="text-xs text-gray-500 dark:text-gray-500">{description}</span>
					)}
				</span>
			</SelectPrimitives.ItemText>
			<SelectPrimitives.ItemIndicator>
				<RiCheckLine
					className="size-5 shrink-0 text-gray-800 dark:text-gray-200"
					aria-hidden="true"
				/>
			</SelectPrimitives.ItemIndicator>
		</SelectPrimitives.Item>
	)
})

SelectItemExtended.displayName = "SelectItemExtended"

export {
	Select,
	SelectContent,
	SelectGroup,
	SelectGroupLabel,
	SelectItem,
	SelectItemExtended,
	SelectItemPeriod,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
	type SelectProps,
}
