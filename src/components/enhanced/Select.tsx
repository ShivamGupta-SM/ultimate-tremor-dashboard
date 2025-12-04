// Tremor Enhanced Select [v1.0.0]
// Improvements: loading state, empty state, sizes, context API

"use client"

import * as ScrollAreaPrimitives from "@radix-ui/react-scroll-area"
import * as SelectPrimitives from "@radix-ui/react-select"
import {
	RiArrowDownSLine,
	RiArrowUpSLine,
	RiCheckLine,
	RiExpandUpDownLine,
	RiLoader2Fill,
} from "@remixicon/react"
import { format } from "date-fns"
import React from "react"
import type { DateRange } from "react-day-picker"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusInput, hasErrorInput } from "@/lib/utils"

const selectVariants = tv({
	slots: {
		trigger: [
			// base
			"group/trigger flex w-full select-none items-center justify-between gap-2 truncate rounded-md border px-3 shadow-xs outline-none transition",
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
			// focus
			focusInput,
		],
		icon: [
			// base
			"shrink-0 transition duration-200",
			// text color
			"text-gray-400 dark:text-gray-600",
			// disabled
			"group-data-[disabled]/trigger:text-gray-300 group-data-[disabled]/trigger:dark:text-gray-600",
		],
		content: [
			// base
			"relative z-50 overflow-hidden rounded-md border shadow-xl shadow-black/[2.5%]",
			// background color
			"bg-white dark:bg-gray-950",
			// text color
			"text-gray-900 dark:text-gray-50",
			// border color
			"border-gray-200 dark:border-gray-800",
			// transition
			"will-change-[transform,opacity]",
			"data-[state=closed]:animate-hide",
			"data-[side=bottom]:animate-slideDownAndFade data-[side=left]:animate-slideLeftAndFade data-[side=right]:animate-slideRightAndFade data-[side=top]:animate-slideUpAndFade",
		],
		item: [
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
		],
	},
	variants: {
		size: {
			large: {
				trigger: "h-11 py-2.5 text-base",
				icon: "size-5",
			},
			medium: {
				trigger: "h-10 py-2 text-sm",
				icon: "size-4",
			},
			small: {
				trigger: "h-9 py-1.5 text-sm",
				icon: "size-4",
			},
			xsmall: {
				trigger: "h-8 py-1 text-xs",
				icon: "size-3.5",
			},
		},
		hasError: {
			true: {
				trigger: hasErrorInput,
			},
		},
	},
	defaultVariants: {
		size: "medium",
	},
})

type SelectContextType = VariantProps<typeof selectVariants> & {
	isLoading?: boolean
}

const SelectContext = React.createContext<SelectContextType>({
	size: "medium",
	hasError: false,
	isLoading: false,
})

const useSelectContext = () => React.useContext(SelectContext)

// ============================================
// Select Root
// ============================================
interface SelectRootProps
	extends React.ComponentProps<typeof SelectPrimitives.Root>,
		SelectContextType {}

const Select = ({
	size = "medium",
	hasError,
	isLoading = false,
	disabled,
	children,
	...rest
}: SelectRootProps) => {
	const [mounted, setMounted] = React.useState(false)

	React.useEffect(() => {
		setMounted(true)
	}, [])

	if (!mounted) {
		return null
	}

	return (
		<SelectContext.Provider value={{ size, hasError, isLoading }}>
			<SelectPrimitives.Root disabled={isLoading || disabled} {...rest}>
				{children}
			</SelectPrimitives.Root>
		</SelectContext.Provider>
	)
}
Select.displayName = "Select"

// ============================================
// Select Group
// ============================================
const SelectGroup = SelectPrimitives.Group
SelectGroup.displayName = "SelectGroup"

// ============================================
// Select Value
// ============================================
const SelectValue = SelectPrimitives.Value
SelectValue.displayName = "SelectValue"

// ============================================
// Select Trigger
// ============================================
const SelectTrigger = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Trigger>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Trigger>
>(({ className, children, ...props }, forwardedRef) => {
	const { size, hasError, isLoading } = useSelectContext()
	const { trigger, icon } = selectVariants({ size, hasError })

	return (
		<SelectPrimitives.Trigger
			ref={forwardedRef}
			className={trigger({ class: className })}
			aria-busy={isLoading}
			{...props}
		>
			<span className="truncate">{children}</span>
			<SelectPrimitives.Icon asChild>
				{isLoading ? (
					<RiLoader2Fill className={cx(icon(), "animate-spin")} aria-hidden="true" />
				) : (
					<RiExpandUpDownLine className={icon()} aria-hidden="true" />
				)}
			</SelectPrimitives.Icon>
		</SelectPrimitives.Trigger>
	)
})
SelectTrigger.displayName = "SelectTrigger"

// ============================================
// Select Scroll Buttons
// ============================================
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
SelectScrollUpButton.displayName = "SelectScrollUpButton"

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
SelectScrollDownButton.displayName = "SelectScrollDownButton"

// ============================================
// Select Content
// ============================================
const SelectContent = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Content>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Content>
>(
	(
		{ className, position = "popper", children, sideOffset = 8, collisionPadding = 10, ...props },
		forwardedRef
	) => {
		const { content } = selectVariants()

		return (
			<SelectPrimitives.Portal>
				<SelectPrimitives.Content
					ref={forwardedRef}
					className={cx(
						content(),
						// widths
						"min-w-[calc(var(--radix-select-trigger-width)-2px)] max-w-[95vw]",
						// heights
						"max-h-[--radix-select-content-available-height]",
						className
					)}
					sideOffset={sideOffset}
					position={position}
					collisionPadding={collisionPadding}
					{...props}
				>
					<SelectScrollUpButton />
					<ScrollAreaPrimitives.Root type="auto">
						<SelectPrimitives.Viewport asChild>
							<ScrollAreaPrimitives.Viewport
								style={{ overflowY: undefined }}
								className="max-h-[196px] w-full scroll-py-1 overflow-auto p-1"
							>
								{children}
							</ScrollAreaPrimitives.Viewport>
						</SelectPrimitives.Viewport>
						<ScrollAreaPrimitives.Scrollbar orientation="vertical" className="w-2 p-0.5">
							<ScrollAreaPrimitives.Thumb className="rounded bg-gray-300 dark:bg-gray-700" />
						</ScrollAreaPrimitives.Scrollbar>
					</ScrollAreaPrimitives.Root>
					<SelectScrollDownButton />
				</SelectPrimitives.Content>
			</SelectPrimitives.Portal>
		)
	}
)
SelectContent.displayName = "SelectContent"

// ============================================
// Select Group Label
// ============================================
const SelectGroupLabel = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Label>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Label>
>(({ className, ...props }, forwardedRef) => (
	<SelectPrimitives.Label
		ref={forwardedRef}
		className={cx(
			"px-3 py-2 text-xs font-medium tracking-wide",
			"text-gray-500 dark:text-gray-500",
			className
		)}
		{...props}
	/>
))
SelectGroupLabel.displayName = "SelectGroupLabel"

// ============================================
// Select Item
// ============================================
const SelectItem = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Item>
>(({ className, children, ...props }, forwardedRef) => {
	const { item } = selectVariants()

	return (
		<SelectPrimitives.Item ref={forwardedRef} className={item({ class: className })} {...props}>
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

// ============================================
// Select Item with Period (date range display)
// ============================================
const SelectItemPeriod = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Item> & {
		period?: DateRange
	}
>(({ className, children, period, ...props }, forwardedRef) => {
	const { item } = selectVariants()

	const formatPeriod = (range: DateRange | undefined) => {
		if (!range || !range.from) return ""
		const from = format(range.from, "MMM d")
		const to = range.to ? format(range.to, "MMM d, yyyy") : ""
		return to ? `${from} - ${to}` : from
	}

	return (
		<SelectPrimitives.Item ref={forwardedRef} className={item({ class: className })} {...props}>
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

// ============================================
// Select Item Extended (with description)
// ============================================
const SelectItemExtended = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Item> & {
		option?: string
		description?: string
	}
>(({ className, children, option, description, ...props }, forwardedRef) => {
	const { item } = selectVariants()

	return (
		<SelectPrimitives.Item ref={forwardedRef} className={item({ class: className })} {...props}>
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

// ============================================
// Select Separator
// ============================================
const SelectSeparator = React.forwardRef<
	React.ElementRef<typeof SelectPrimitives.Separator>,
	React.ComponentPropsWithoutRef<typeof SelectPrimitives.Separator>
>(({ className, ...props }, forwardedRef) => (
	<SelectPrimitives.Separator
		ref={forwardedRef}
		className={cx("-mx-1 my-1 h-px", "bg-gray-200 dark:bg-gray-800", className)}
		{...props}
	/>
))
SelectSeparator.displayName = "SelectSeparator"

// ============================================
// Select Empty State
// ============================================
function SelectEmpty({
	className,
	children = "No options available",
	...rest
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cx(
				"flex items-center justify-center py-6 text-sm text-gray-500 dark:text-gray-400",
				className
			)}
			role="status"
			aria-live="polite"
			{...rest}
		>
			{children}
		</div>
	)
}
SelectEmpty.displayName = "SelectEmpty"

// ============================================
// Select Loading State
// ============================================
function SelectLoading({
	className,
	children = "Loading...",
	...rest
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cx(
				"flex items-center justify-center gap-2 py-6 text-sm text-gray-500 dark:text-gray-400",
				className
			)}
			role="status"
			aria-live="polite"
			aria-busy="true"
			{...rest}
		>
			<RiLoader2Fill className="size-4 animate-spin" aria-hidden="true" />
			{children}
		</div>
	)
}
SelectLoading.displayName = "SelectLoading"

export {
	Select,
	SelectContent,
	SelectEmpty,
	SelectGroup,
	SelectGroupLabel,
	SelectItem,
	SelectItemExtended,
	SelectItemPeriod,
	SelectLoading,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
	selectVariants,
}
