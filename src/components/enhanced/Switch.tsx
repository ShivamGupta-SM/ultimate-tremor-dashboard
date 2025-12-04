// Tremor Enhanced Switch [v1.0.0]
// Improvements: sizes, pressed animation, labeled switch, switch group

"use client"

import * as SwitchPrimitives from "@radix-ui/react-switch"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusRing } from "@/lib/utils"

const switchVariants = tv({
	slots: {
		root: [
			"group/switch relative isolate inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5 shadow-inner outline-none ring-1 ring-inset transition-all",
			"bg-gray-200 dark:bg-gray-800",
			"ring-black/5 dark:ring-gray-700",
			// hover
			"hover:bg-gray-300 dark:hover:bg-gray-700",
			// checked
			"data-[state=checked]:bg-blue-500 data-[state=checked]:ring-blue-500/20",
			"data-[state=checked]:hover:bg-blue-600",
			// disabled - remove hover effects for disabled state
			"data-[disabled]:cursor-default data-[disabled]:opacity-50",
			"data-[disabled]:pointer-events-none",
			focusRing,
		],
		thumb: [
			"pointer-events-none relative inline-block transform appearance-none rounded-full border-none shadow-md outline-none transition-all duration-150 ease-in-out",
			"bg-white dark:bg-gray-100",
			// pressed animation
			"group-active/switch:scale-90",
			// disabled
			"group-data-[disabled]/switch:shadow-none group-data-[disabled]/switch:scale-100",
		],
	},
	variants: {
		size: {
			small: {
				root: "h-4 w-7",
				thumb: "h-3 w-3 data-[state=checked]:translate-x-3 data-[state=unchecked]:translate-x-0",
			},
			medium: {
				root: "h-5 w-9",
				thumb: "h-4 w-4 data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
			},
			large: {
				root: "h-6 w-11",
				thumb: "h-5 w-5 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0",
			},
		},
	},
	defaultVariants: {
		size: "medium",
	},
})

type SwitchVariantProps = VariantProps<typeof switchVariants>

// ============================================
// Switch
// ============================================
interface SwitchProps
	extends Omit<React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>, "asChild">,
		SwitchVariantProps {}

const Switch = React.forwardRef<React.ElementRef<typeof SwitchPrimitives.Root>, SwitchProps>(
	({ className, size, ...props }, forwardedRef) => {
		const { root, thumb } = switchVariants({ size })

		return (
			<SwitchPrimitives.Root ref={forwardedRef} className={root({ class: className })} {...props}>
				<SwitchPrimitives.Thumb className={thumb()} />
			</SwitchPrimitives.Root>
		)
	}
)
Switch.displayName = "Switch"

// ============================================
// Labeled Switch
// ============================================
interface LabeledSwitchProps extends SwitchProps {
	label: string
	description?: string
	labelPosition?: "left" | "right"
	id?: string
}

function LabeledSwitch({
	label,
	description,
	labelPosition = "right",
	id,
	disabled,
	size = "medium",
	className,
	...rest
}: LabeledSwitchProps) {
	const generatedId = React.useId()
	const switchId = id || generatedId

	const labelContent = (
		<div className="flex flex-col gap-0.5">
			<label
				htmlFor={switchId}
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
	)

	return (
		<div
			className={cx(
				"inline-flex items-center gap-3",
				labelPosition === "left" && "flex-row-reverse",
				className
			)}
		>
			<Switch id={switchId} disabled={disabled} size={size} {...rest} />
			{labelContent}
		</div>
	)
}
LabeledSwitch.displayName = "LabeledSwitch"

// ============================================
// Switch Group
// ============================================
interface SwitchGroupProps extends React.HTMLAttributes<HTMLDivElement> {
	label?: string
	orientation?: "horizontal" | "vertical"
}

function SwitchGroup({
	children,
	label,
	orientation = "vertical",
	className,
	...rest
}: SwitchGroupProps) {
	return (
		<div className={cx("flex flex-col gap-3", className)} role="group" aria-label={label} {...rest}>
			{label && (
				<span className="text-sm font-medium text-gray-900 dark:text-gray-50">{label}</span>
			)}
			<div
				className={cx("flex gap-4", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap")}
			>
				{children}
			</div>
		</div>
	)
}
SwitchGroup.displayName = "SwitchGroup"

// ============================================
// Switch with Icons (on/off indicators)
// ============================================
interface IconSwitchProps extends SwitchProps {
	checkedIcon?: React.ReactNode
	uncheckedIcon?: React.ReactNode
}

const IconSwitch = React.forwardRef<
	React.ElementRef<typeof SwitchPrimitives.Root>,
	IconSwitchProps
>(({ className, size = "medium", checkedIcon, uncheckedIcon, ...rest }, forwardedRef) => {
	const { root, thumb } = switchVariants({ size })

	return (
		<SwitchPrimitives.Root ref={forwardedRef} className={root({ class: className })} {...rest}>
			{/* Icons in the track */}
			{(checkedIcon || uncheckedIcon) && (
				<div className="absolute inset-0 flex items-center justify-between px-1">
					<span
						className={cx(
							"text-white opacity-0 transition-opacity",
							"group-data-[state=checked]/switch:opacity-100",
							size === "small" && "text-[8px]",
							size === "medium" && "text-[10px]",
							size === "large" && "text-xs"
						)}
					>
						{checkedIcon}
					</span>
					<span
						className={cx(
							"text-gray-500 opacity-100 transition-opacity",
							"group-data-[state=checked]/switch:opacity-0",
							size === "small" && "text-[8px]",
							size === "medium" && "text-[10px]",
							size === "large" && "text-xs"
						)}
					>
						{uncheckedIcon}
					</span>
				</div>
			)}
			<SwitchPrimitives.Thumb className={cx(thumb(), "relative z-10")} />
		</SwitchPrimitives.Root>
	)
})
IconSwitch.displayName = "IconSwitch"

export { IconSwitch, LabeledSwitch, Switch, SwitchGroup, switchVariants, type SwitchProps }
