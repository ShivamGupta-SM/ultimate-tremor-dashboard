// Tremor Enhanced RadioGroup [v1.0.0]
// Improvements: sizes, animated indicator, labeled radio, radio cards, radio group with description

"use client"

import * as RadioGroupPrimitives from "@radix-ui/react-radio-group"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusRing } from "@/lib/utils"

const radioVariants = tv({
	slots: {
		root: "grid gap-2",
		item: "group/radio relative shrink-0 outline-none",
		indicator: "flex items-center justify-center",
		circle: [
			"flex shrink-0 items-center justify-center rounded-full border shadow-sm transition-all duration-200 ease-out",
			"border-gray-300 dark:border-gray-700",
			"bg-white dark:bg-gray-950",
			// hover
			"group-hover/radio:border-gray-400 dark:group-hover/radio:border-gray-600",
			// checked
			"group-data-[state=checked]/radio:border-blue-500 group-data-[state=checked]/radio:bg-blue-500",
			"dark:group-data-[state=checked]/radio:border-blue-500 dark:group-data-[state=checked]/radio:bg-blue-500",
			// disabled
			"group-data-[disabled]/radio:cursor-not-allowed group-data-[disabled]/radio:opacity-50",
			"group-data-[disabled]/radio:border-gray-200 group-data-[disabled]/radio:bg-gray-100",
			"dark:group-data-[disabled]/radio:border-gray-800 dark:group-data-[disabled]/radio:bg-gray-900",
		],
		dot: [
			"rounded-full bg-white transition-transform duration-200 ease-out",
			"scale-0 group-data-[state=checked]/radio:scale-100",
		],
	},
	variants: {
		size: {
			small: {
				circle: "size-4",
				dot: "size-1.5",
			},
			medium: {
				circle: "size-5",
				dot: "size-2",
			},
			large: {
				circle: "size-6",
				dot: "size-2.5",
			},
		},
	},
	defaultVariants: {
		size: "medium",
	},
})

type RadioVariantProps = VariantProps<typeof radioVariants>

// ============================================
// RadioGroup Context
// ============================================
type RadioGroupContextType = RadioVariantProps

const RadioGroupContext = React.createContext<RadioGroupContextType>({
	size: "medium",
})

const useRadioGroupContext = () => React.useContext(RadioGroupContext)

// ============================================
// RadioGroup Root
// ============================================
interface RadioGroupProps
	extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Root>,
		RadioVariantProps {}

const RadioGroup = React.forwardRef<
	React.ElementRef<typeof RadioGroupPrimitives.Root>,
	RadioGroupProps
>(({ className, size = "medium", ...props }, forwardedRef) => {
	const { root } = radioVariants({ size })

	return (
		<RadioGroupContext.Provider value={{ size }}>
			<RadioGroupPrimitives.Root
				ref={forwardedRef}
				className={root({ class: className })}
				{...props}
			/>
		</RadioGroupContext.Provider>
	)
})
RadioGroup.displayName = "RadioGroup"

// ============================================
// RadioGroupItem
// ============================================
const RadioGroupItem = React.forwardRef<
	React.ElementRef<typeof RadioGroupPrimitives.Item>,
	React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Item>
>(({ className, ...props }, forwardedRef) => {
	const { size } = useRadioGroupContext()
	const { item, circle, dot } = radioVariants({ size })

	return (
		<RadioGroupPrimitives.Item
			ref={forwardedRef}
			className={cx(item(), focusRing, className)}
			{...props}
		>
			<div className={circle()}>
				<RadioGroupPrimitives.Indicator className="flex items-center justify-center">
					<div className={dot()} />
				</RadioGroupPrimitives.Indicator>
			</div>
		</RadioGroupPrimitives.Item>
	)
})
RadioGroupItem.displayName = "RadioGroupItem"

// ============================================
// Labeled Radio
// ============================================
interface LabeledRadioProps
	extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Item> {
	label: string
	description?: string
}

const LabeledRadio = React.forwardRef<
	React.ElementRef<typeof RadioGroupPrimitives.Item>,
	LabeledRadioProps
>(({ className, label, description, disabled, ...props }, forwardedRef) => {
	const { size } = useRadioGroupContext()
	const { item, circle, dot } = radioVariants({ size })
	const id = React.useId()

	return (
		<div className={cx("flex items-start gap-3", className)}>
			<RadioGroupPrimitives.Item
				ref={forwardedRef}
				id={id}
				disabled={disabled}
				className={cx(item(), "mt-0.5", focusRing)}
				{...props}
			>
				<div className={circle()}>
					<RadioGroupPrimitives.Indicator className="flex items-center justify-center">
						<div className={dot()} />
					</RadioGroupPrimitives.Indicator>
				</div>
			</RadioGroupPrimitives.Item>
			<div className="flex flex-col gap-0.5">
				<label
					htmlFor={id}
					className={cx(
						"text-sm font-medium text-gray-900 dark:text-gray-50",
						"cursor-pointer select-none",
						disabled && "cursor-not-allowed text-gray-400 dark:text-gray-600"
					)}
				>
					{label}
				</label>
				{description && (
					<span
						className={cx(
							"text-xs text-gray-500 dark:text-gray-400",
							disabled && "text-gray-400 dark:text-gray-600"
						)}
					>
						{description}
					</span>
				)}
			</div>
		</div>
	)
})
LabeledRadio.displayName = "LabeledRadio"

// ============================================
// Radio Card
// ============================================
interface RadioCardProps extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitives.Item> {
	label: string
	description?: string
	icon?: React.ReactNode
}

const RadioCard = React.forwardRef<
	React.ElementRef<typeof RadioGroupPrimitives.Item>,
	RadioCardProps
>(({ className, label, description, icon, disabled, ...props }, forwardedRef) => {
	const { size } = useRadioGroupContext()
	const { circle, dot } = radioVariants({ size })
	const id = React.useId()

	return (
		<RadioGroupPrimitives.Item
			ref={forwardedRef}
			id={id}
			disabled={disabled}
			className={cx(
				"group/radio relative flex cursor-pointer items-start gap-3 rounded-lg border p-4 outline-none transition-all duration-200",
				"border-gray-200 dark:border-gray-800",
				"bg-white dark:bg-gray-950",
				// hover
				"hover:border-gray-300 hover:bg-gray-50 dark:hover:border-gray-700 dark:hover:bg-gray-900",
				// checked
				"data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-50/50",
				"dark:data-[state=checked]:border-blue-500 dark:data-[state=checked]:bg-blue-950/30",
				// disabled
				"data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
				focusRing,
				className
			)}
			{...props}
		>
			<div className={cx(circle(), "mt-0.5")}>
				<RadioGroupPrimitives.Indicator className="flex items-center justify-center">
					<div className={dot()} />
				</RadioGroupPrimitives.Indicator>
			</div>
			<div className="flex flex-1 flex-col gap-1">
				<div className="flex items-center gap-2">
					{icon && <span className="text-gray-500 dark:text-gray-400">{icon}</span>}
					<label
						htmlFor={id}
						className={cx(
							"text-sm font-medium text-gray-900 dark:text-gray-50",
							"cursor-pointer select-none",
							disabled && "cursor-not-allowed"
						)}
					>
						{label}
					</label>
				</div>
				{description && (
					<span className="text-xs text-gray-500 dark:text-gray-400">{description}</span>
				)}
			</div>
		</RadioGroupPrimitives.Item>
	)
})
RadioCard.displayName = "RadioCard"

// ============================================
// RadioGroup with Title
// ============================================
interface RadioGroupWithTitleProps extends RadioGroupProps {
	title?: string
	description?: string
}

function RadioGroupWithTitle({
	title,
	description,
	children,
	className,
	...props
}: RadioGroupWithTitleProps) {
	return (
		<div className={cx("flex flex-col gap-3", className)}>
			{(title || description) && (
				<div className="flex flex-col gap-1">
					{title && (
						<span className="text-sm font-medium text-gray-900 dark:text-gray-50">{title}</span>
					)}
					{description && (
						<span className="text-xs text-gray-500 dark:text-gray-400">{description}</span>
					)}
				</div>
			)}
			<RadioGroup {...props}>{children}</RadioGroup>
		</div>
	)
}
RadioGroupWithTitle.displayName = "RadioGroupWithTitle"

// ============================================
// Horizontal RadioGroup
// ============================================
interface HorizontalRadioGroupProps extends RadioGroupProps {
	items: Array<{ value: string; label: string; disabled?: boolean }>
}

function HorizontalRadioGroup({
	items,
	className,
	size = "medium",
	...props
}: HorizontalRadioGroupProps) {
	return (
		<RadioGroup className={cx("flex flex-row flex-wrap gap-4", className)} size={size} {...props}>
			{items.map((item) => (
				<LabeledRadio
					key={item.value}
					value={item.value}
					label={item.label}
					disabled={item.disabled}
				/>
			))}
		</RadioGroup>
	)
}
HorizontalRadioGroup.displayName = "HorizontalRadioGroup"

export {
	HorizontalRadioGroup,
	LabeledRadio,
	RadioCard,
	RadioGroup,
	RadioGroupItem,
	RadioGroupWithTitle,
	radioVariants,
	type RadioGroupProps,
}
