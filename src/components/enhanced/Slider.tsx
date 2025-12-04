// Tremor Enhanced Slider [v1.0.0]
// Improvements: sizes, colors, labeled slider, range slider, marked slider, tooltip display

"use client"

import * as SliderPrimitive from "@radix-ui/react-slider"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusRing } from "@/lib/utils"

const sliderVariants = tv({
	slots: {
		root: "relative flex w-full touch-none select-none items-center",
		track: "relative w-full grow overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800",
		range: "absolute h-full rounded-full",
		thumb: [
			"block shrink-0 rounded-full border-2 border-white bg-white shadow-md outline-none transition-all duration-150",
			"hover:scale-110",
			"focus-visible:ring-2 focus-visible:ring-blue-500/20",
			"disabled:pointer-events-none disabled:opacity-50",
		],
	},
	variants: {
		size: {
			small: {
				root: "h-4",
				track: "h-1",
				thumb: "size-3",
			},
			medium: {
				root: "h-5",
				track: "h-1.5",
				thumb: "size-4",
			},
			large: {
				root: "h-6",
				track: "h-2",
				thumb: "size-5",
			},
		},
		color: {
			blue: {
				range: "bg-blue-500",
				thumb: "border-blue-500 bg-blue-500",
			},
			green: {
				range: "bg-emerald-500",
				thumb: "border-emerald-500 bg-emerald-500",
			},
			red: {
				range: "bg-red-500",
				thumb: "border-red-500 bg-red-500",
			},
			orange: {
				range: "bg-orange-500",
				thumb: "border-orange-500 bg-orange-500",
			},
			purple: {
				range: "bg-purple-500",
				thumb: "border-purple-500 bg-purple-500",
			},
			gray: {
				range: "bg-gray-500",
				thumb: "border-gray-500 bg-gray-500",
			},
		},
	},
	defaultVariants: {
		size: "medium",
		color: "blue",
	},
})

type SliderVariantProps = VariantProps<typeof sliderVariants>

// ============================================
// Slider Context
// ============================================
type SliderContextType = SliderVariantProps

const SliderContext = React.createContext<SliderContextType>({
	size: "medium",
	color: "blue",
})

const useSliderContext = () => React.useContext(SliderContext)

// ============================================
// Base Slider
// ============================================
interface SliderProps
	extends Omit<React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>, "asChild" | "color">,
		SliderVariantProps {
	ariaLabelThumb?: string
}

const Slider = React.forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
	({ className, size = "medium", color = "blue", ariaLabelThumb, ...props }, forwardedRef) => {
		const value = props.value || props.defaultValue || [0]
		const { root, track, range, thumb } = sliderVariants({ size, color })

		return (
			<SliderContext.Provider value={{ size, color }}>
				<SliderPrimitive.Root ref={forwardedRef} className={root({ class: className })} {...props}>
					<SliderPrimitive.Track className={track()}>
						<SliderPrimitive.Range className={range()} />
					</SliderPrimitive.Track>
					{value.map((_, index) => (
						<SliderPrimitive.Thumb
							key={index}
							className={cx(thumb(), focusRing)}
							aria-label={ariaLabelThumb}
						/>
					))}
				</SliderPrimitive.Root>
			</SliderContext.Provider>
		)
	}
)
Slider.displayName = "Slider"

// ============================================
// Labeled Slider
// ============================================
interface LabeledSliderProps extends SliderProps {
	label?: string
	showValue?: boolean
	formatValue?: (value: number) => string
	valuePosition?: "right" | "below"
}

function LabeledSlider({
	label,
	showValue = true,
	formatValue = (v) => v.toString(),
	valuePosition = "right",
	value,
	defaultValue,
	onValueChange,
	className,
	...props
}: LabeledSliderProps) {
	const [internalValue, setInternalValue] = React.useState(defaultValue || [0])
	const currentValue = value || internalValue

	const handleValueChange = (newValue: number[]) => {
		setInternalValue(newValue)
		onValueChange?.(newValue)
	}

	const displayValue = Array.isArray(currentValue)
		? currentValue.length > 1
			? `${formatValue(currentValue[0])} - ${formatValue(currentValue[1])}`
			: formatValue(currentValue[0])
		: formatValue(currentValue as number)

	return (
		<div className={cx("flex flex-col gap-2", className)}>
			{(label || (showValue && valuePosition === "right")) && (
				<div className="flex items-center justify-between">
					{label && (
						<span className="text-sm font-medium text-gray-900 dark:text-gray-50">{label}</span>
					)}
					{showValue && valuePosition === "right" && (
						<span className="text-sm tabular-nums text-gray-500 dark:text-gray-400">
							{displayValue}
						</span>
					)}
				</div>
			)}
			<Slider value={currentValue} onValueChange={handleValueChange} {...props} />
			{showValue && valuePosition === "below" && (
				<span className="text-center text-sm tabular-nums text-gray-500 dark:text-gray-400">
					{displayValue}
				</span>
			)}
		</div>
	)
}
LabeledSlider.displayName = "LabeledSlider"

// ============================================
// Range Slider
// ============================================
interface RangeSliderProps extends Omit<SliderProps, "value" | "defaultValue"> {
	value?: [number, number]
	defaultValue?: [number, number]
	label?: string
	showValue?: boolean
	formatValue?: (value: number) => string
}

function RangeSlider({
	value,
	defaultValue = [25, 75],
	label,
	showValue = true,
	formatValue = (v) => v.toString(),
	onValueChange,
	className,
	size = "medium",
	color = "blue",
	...props
}: RangeSliderProps) {
	const [internalValue, setInternalValue] = React.useState<[number, number]>(defaultValue)
	const currentValue = value || internalValue
	const { root, track, range, thumb } = sliderVariants({ size, color })

	const handleValueChange = (newValue: number[]) => {
		const rangeValue = [newValue[0], newValue[1]] as [number, number]
		setInternalValue(rangeValue)
		onValueChange?.(rangeValue)
	}

	return (
		<div className={cx("flex flex-col gap-2", className)}>
			{(label || showValue) && (
				<div className="flex items-center justify-between">
					{label && (
						<span className="text-sm font-medium text-gray-900 dark:text-gray-50">{label}</span>
					)}
					{showValue && (
						<span className="text-sm tabular-nums text-gray-500 dark:text-gray-400">
							{formatValue(currentValue[0])} - {formatValue(currentValue[1])}
						</span>
					)}
				</div>
			)}
			<SliderPrimitive.Root
				className={root()}
				value={currentValue}
				onValueChange={handleValueChange}
				{...props}
			>
				<SliderPrimitive.Track className={track()}>
					<SliderPrimitive.Range className={range()} />
				</SliderPrimitive.Track>
				<SliderPrimitive.Thumb className={cx(thumb(), focusRing)} />
				<SliderPrimitive.Thumb className={cx(thumb(), focusRing)} />
			</SliderPrimitive.Root>
		</div>
	)
}
RangeSlider.displayName = "RangeSlider"

// ============================================
// Marked Slider (with step labels)
// ============================================
interface SliderMark {
	value: number
	label?: string
}

interface MarkedSliderProps extends SliderProps {
	marks: SliderMark[]
	label?: string
	showValue?: boolean
}

function MarkedSlider({
	marks,
	label,
	showValue = true,
	value,
	defaultValue,
	onValueChange,
	min = 0,
	max = 100,
	className,
	size = "medium",
	color = "blue",
	...props
}: MarkedSliderProps) {
	const [internalValue, setInternalValue] = React.useState(defaultValue || [min])
	const currentValue = value || internalValue
	const { root, track, range, thumb } = sliderVariants({ size, color })

	const handleValueChange = (newValue: number[]) => {
		setInternalValue(newValue)
		onValueChange?.(newValue)
	}

	return (
		<div className={cx("flex flex-col gap-2", className)}>
			{(label || showValue) && (
				<div className="flex items-center justify-between">
					{label && (
						<span className="text-sm font-medium text-gray-900 dark:text-gray-50">{label}</span>
					)}
					{showValue && (
						<span className="text-sm tabular-nums text-gray-500 dark:text-gray-400">
							{Array.isArray(currentValue) ? currentValue[0] : currentValue}
						</span>
					)}
				</div>
			)}
			<div className="relative pb-6">
				<SliderPrimitive.Root
					className={root()}
					value={currentValue}
					onValueChange={handleValueChange}
					min={min}
					max={max}
					{...props}
				>
					<SliderPrimitive.Track className={track()}>
						<SliderPrimitive.Range className={range()} />
					</SliderPrimitive.Track>
					<SliderPrimitive.Thumb className={cx(thumb(), focusRing)} />
				</SliderPrimitive.Root>
				{/* Marks */}
				<div className="absolute bottom-0 left-0 right-0 flex justify-between">
					{marks.map((mark) => {
						const position = ((mark.value - min) / (max - min)) * 100
						return (
							<span
								key={mark.value}
								className="absolute -translate-x-1/2 text-xs text-gray-500 dark:text-gray-400"
								style={{ left: `${position}%` }}
							>
								{mark.label ?? mark.value}
							</span>
						)
					})}
				</div>
			</div>
		</div>
	)
}
MarkedSlider.displayName = "MarkedSlider"

// ============================================
// Slider with Tooltip
// ============================================
interface TooltipSliderProps extends SliderProps {
	formatValue?: (value: number) => string
}

const TooltipSlider = React.forwardRef<
	React.ElementRef<typeof SliderPrimitive.Root>,
	TooltipSliderProps
>(
	(
		{ className, size = "medium", color = "blue", formatValue = (v) => v.toString(), ...props },
		forwardedRef
	) => {
		const [showTooltip, setShowTooltip] = React.useState(false)
		const value = props.value || props.defaultValue || [0]
		const { root, track, range, thumb } = sliderVariants({ size, color })

		return (
			<SliderPrimitive.Root
				ref={forwardedRef}
				className={root({ class: className })}
				onPointerDown={() => setShowTooltip(true)}
				onPointerUp={() => setShowTooltip(false)}
				onPointerLeave={() => setShowTooltip(false)}
				{...props}
			>
				<SliderPrimitive.Track className={track()}>
					<SliderPrimitive.Range className={range()} />
				</SliderPrimitive.Track>
				{value.map((v, index) => (
					<SliderPrimitive.Thumb key={index} className={cx(thumb(), focusRing, "relative")}>
						{showTooltip && (
							<div
								className={cx(
									"absolute -top-8 left-1/2 -translate-x-1/2 rounded bg-gray-900 px-2 py-1 text-xs text-white shadow-lg",
									"dark:bg-gray-50 dark:text-gray-900"
								)}
							>
								{formatValue(v)}
								<div
									className={cx(
										"absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-gray-900",
										"dark:bg-gray-50"
									)}
								/>
							</div>
						)}
					</SliderPrimitive.Thumb>
				))}
			</SliderPrimitive.Root>
		)
	}
)
TooltipSlider.displayName = "TooltipSlider"

// ============================================
// Steps Slider (discrete steps)
// ============================================
interface StepsSliderProps extends Omit<SliderProps, "step"> {
	steps: number
	label?: string
	showStepDots?: boolean
}

function StepsSlider({
	steps,
	label,
	showStepDots = true,
	min = 0,
	max = 100,
	className,
	size = "medium",
	color = "blue",
	...props
}: StepsSliderProps) {
	const stepValue = (max - min) / steps
	const { root, track, range, thumb } = sliderVariants({ size, color })

	return (
		<div className={cx("flex flex-col gap-2", className)}>
			{label && (
				<span className="text-sm font-medium text-gray-900 dark:text-gray-50">{label}</span>
			)}
			<div className="relative">
				<SliderPrimitive.Root className={root()} min={min} max={max} step={stepValue} {...props}>
					<SliderPrimitive.Track className={track()}>
						<SliderPrimitive.Range className={range()} />
					</SliderPrimitive.Track>
					<SliderPrimitive.Thumb className={cx(thumb(), focusRing)} />
				</SliderPrimitive.Root>
				{/* Step dots */}
				{showStepDots && (
					<div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-1">
						{Array.from({ length: steps + 1 }).map((_, index) => (
							<div key={index} className="size-1.5 rounded-full bg-gray-300 dark:bg-gray-700" />
						))}
					</div>
				)}
			</div>
		</div>
	)
}
StepsSlider.displayName = "StepsSlider"

export {
	LabeledSlider,
	MarkedSlider,
	RangeSlider,
	Slider,
	sliderVariants,
	StepsSlider,
	TooltipSlider,
	type SliderProps,
}
