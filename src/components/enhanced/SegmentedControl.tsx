// Tremor Enhanced SegmentedControl [v1.0.0]
// New component: iOS-style toggle, sizes, icons, animated indicator

"use client"

import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const segmentedControlVariants = tv({
	slots: {
		root: ["relative inline-flex items-center rounded-lg p-1", "bg-gray-100 dark:bg-gray-900"],
		segment: [
			"relative z-10 inline-flex cursor-pointer items-center justify-center whitespace-nowrap font-medium transition-colors",
			"text-gray-600 dark:text-gray-400",
			"hover:text-gray-900 dark:hover:text-gray-200",
			"data-[state=active]:text-gray-900 dark:data-[state=active]:text-gray-50",
			"disabled:pointer-events-none disabled:opacity-50",
			"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
		],
		indicator: [
			"absolute rounded-md bg-white shadow-sm transition-all duration-200 ease-out",
			"dark:bg-gray-800",
		],
		icon: "shrink-0",
	},
	variants: {
		size: {
			small: {
				root: "gap-0.5 p-0.5",
				segment: "h-7 gap-1.5 rounded-md px-2.5 text-xs",
				icon: "size-3.5",
			},
			medium: {
				root: "gap-1 p-1",
				segment: "h-8 gap-2 rounded-md px-3 text-sm",
				icon: "size-4",
			},
			large: {
				root: "gap-1 p-1",
				segment: "h-10 gap-2 rounded-lg px-4 text-sm",
				icon: "size-5",
			},
		},
		fullWidth: {
			true: {
				root: "w-full",
				segment: "flex-1",
			},
		},
	},
	defaultVariants: {
		size: "medium",
	},
})

type SegmentedControlVariantProps = VariantProps<typeof segmentedControlVariants>

// ============================================
// SegmentedControl
// ============================================
interface SegmentOption {
	value: string
	label: string
	icon?: React.ReactNode
	disabled?: boolean
}

interface SegmentedControlProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
		SegmentedControlVariantProps {
	options: SegmentOption[]
	value?: string
	defaultValue?: string
	onChange?: (value: string) => void
	name?: string
}

function SegmentedControl({
	options,
	value,
	defaultValue,
	onChange,
	name,
	size = "medium",
	fullWidth,
	className,
	...props
}: SegmentedControlProps) {
	const [internalValue, setInternalValue] = React.useState(defaultValue || options[0]?.value)
	const currentValue = value ?? internalValue
	const containerRef = React.useRef<HTMLDivElement>(null)
	const [indicatorStyle, setIndicatorStyle] = React.useState({ width: 0, left: 0 })

	const { root, segment, indicator, icon } = segmentedControlVariants({ size, fullWidth })

	// Update indicator position
	React.useEffect(() => {
		const container = containerRef.current
		if (!container) return

		const activeElement = container.querySelector(`[data-value="${currentValue}"]`) as HTMLElement
		if (activeElement) {
			setIndicatorStyle({
				width: activeElement.offsetWidth,
				left: activeElement.offsetLeft,
			})
		}
	}, [currentValue])

	const handleChange = (newValue: string) => {
		if (!value) {
			setInternalValue(newValue)
		}
		onChange?.(newValue)
	}

	return (
		<div
			ref={containerRef}
			role="radiogroup"
			aria-label={name}
			className={root({ class: className })}
			{...props}
		>
			{/* Animated indicator */}
			<div
				className={indicator()}
				style={{
					width: indicatorStyle.width,
					left: indicatorStyle.left,
					height: "calc(100% - 8px)",
					top: "4px",
				}}
				aria-hidden="true"
			/>

			{/* Segments */}
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					role="radio"
					aria-checked={currentValue === option.value}
					data-state={currentValue === option.value ? "active" : "inactive"}
					data-value={option.value}
					disabled={option.disabled}
					onClick={() => handleChange(option.value)}
					className={segment()}
				>
					{option.icon && <span className={icon()}>{option.icon}</span>}
					{option.label}
				</button>
			))}
		</div>
	)
}
SegmentedControl.displayName = "SegmentedControl"

// ============================================
// Icon-only SegmentedControl
// ============================================
interface IconSegmentOption {
	value: string
	icon: React.ReactNode
	ariaLabel: string
	disabled?: boolean
}

interface IconSegmentedControlProps extends Omit<SegmentedControlProps, "options"> {
	options: IconSegmentOption[]
}

function IconSegmentedControl({ options, size = "medium", ...props }: IconSegmentedControlProps) {
	const mappedOptions = options.map((opt) => ({
		value: opt.value,
		label: "",
		icon: opt.icon,
		disabled: opt.disabled,
	}))

	return <SegmentedControl options={mappedOptions} size={size} {...props} />
}
IconSegmentedControl.displayName = "IconSegmentedControl"

// ============================================
// Tab-style SegmentedControl (no background)
// ============================================
// Color classes for tab indicator
const tabIndicatorColors: Record<string, string> = {
	blue: "bg-blue-500",
	green: "bg-green-500",
	red: "bg-red-500",
	purple: "bg-purple-500",
	orange: "bg-orange-500",
	gray: "bg-gray-500",
}

interface TabSegmentedControlProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
		SegmentedControlVariantProps {
	options: SegmentOption[]
	value?: string
	defaultValue?: string
	onChange?: (value: string) => void
	color?: keyof typeof tabIndicatorColors
}

function TabSegmentedControl({
	options,
	value,
	defaultValue,
	onChange,
	size = "medium",
	fullWidth,
	color = "blue",
	className,
	...props
}: TabSegmentedControlProps) {
	const [internalValue, setInternalValue] = React.useState(defaultValue || options[0]?.value)
	const currentValue = value ?? internalValue
	const containerRef = React.useRef<HTMLDivElement>(null)
	const [indicatorStyle, setIndicatorStyle] = React.useState({ width: 0, left: 0 })

	const { segment, icon } = segmentedControlVariants({ size, fullWidth })

	// Update indicator position
	React.useEffect(() => {
		const container = containerRef.current
		if (!container) return

		const activeElement = container.querySelector(`[data-value="${currentValue}"]`) as HTMLElement
		if (activeElement) {
			setIndicatorStyle({
				width: activeElement.offsetWidth,
				left: activeElement.offsetLeft,
			})
		}
	}, [currentValue])

	const handleChange = (newValue: string) => {
		if (!value) {
			setInternalValue(newValue)
		}
		onChange?.(newValue)
	}

	return (
		<div
			ref={containerRef}
			role="radiogroup"
			className={cx(
				"relative inline-flex items-center border-b border-gray-200 dark:border-gray-800",
				fullWidth && "w-full",
				className
			)}
			{...props}
		>
			{/* Animated underline indicator */}
			<div
				className={cx(
					"absolute bottom-0 h-0.5 transition-all duration-200 ease-out",
					tabIndicatorColors[color]
				)}
				style={{
					width: indicatorStyle.width,
					left: indicatorStyle.left,
				}}
				aria-hidden="true"
			/>

			{/* Segments */}
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					role="radio"
					aria-checked={currentValue === option.value}
					data-state={currentValue === option.value ? "active" : "inactive"}
					data-value={option.value}
					disabled={option.disabled}
					onClick={() => handleChange(option.value)}
					className={cx(
						segment(),
						"rounded-none border-b-2 border-transparent bg-transparent",
						"data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400",
						fullWidth && "flex-1"
					)}
				>
					{option.icon && <span className={icon()}>{option.icon}</span>}
					{option.label}
				</button>
			))}
		</div>
	)
}
TabSegmentedControl.displayName = "TabSegmentedControl"

// ============================================
// Button Group SegmentedControl (outlined style)
// ============================================
interface ButtonGroupSegmentedControlProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
		SegmentedControlVariantProps {
	options: SegmentOption[]
	value?: string
	defaultValue?: string
	onChange?: (value: string) => void
}

function ButtonGroupSegmentedControl({
	options,
	value,
	defaultValue,
	onChange,
	size = "medium",
	className,
	...props
}: ButtonGroupSegmentedControlProps) {
	const [internalValue, setInternalValue] = React.useState(defaultValue || options[0]?.value)
	const currentValue = value ?? internalValue

	const sizeClasses = {
		small: "h-8 px-3 text-xs",
		medium: "h-9 px-4 text-sm",
		large: "h-10 px-5 text-sm",
	}

	const handleChange = (newValue: string) => {
		if (!value) {
			setInternalValue(newValue)
		}
		onChange?.(newValue)
	}

	return (
		<div role="radiogroup" className={cx("inline-flex", className)} {...props}>
			{options.map((option, index) => (
				<button
					key={option.value}
					type="button"
					role="radio"
					aria-checked={currentValue === option.value}
					disabled={option.disabled}
					onClick={() => handleChange(option.value)}
					className={cx(
						"inline-flex items-center justify-center gap-2 border font-medium transition-colors",
						"focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
						"disabled:pointer-events-none disabled:opacity-50",
						sizeClasses[size || "medium"],
						// Border radius
						index === 0 && "rounded-l-lg",
						index === options.length - 1 && "rounded-r-lg",
						// Border collapse
						index !== 0 && "-ml-px",
						// Active state
						currentValue === option.value
							? "z-10 border-blue-500 bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400"
							: "border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-300 dark:hover:bg-gray-900"
					)}
				>
					{option.icon}
					{option.label}
				</button>
			))}
		</div>
	)
}
ButtonGroupSegmentedControl.displayName = "ButtonGroupSegmentedControl"

export {
	ButtonGroupSegmentedControl,
	IconSegmentedControl,
	SegmentedControl,
	segmentedControlVariants,
	TabSegmentedControl,
	type SegmentedControlProps,
	type SegmentOption,
}
