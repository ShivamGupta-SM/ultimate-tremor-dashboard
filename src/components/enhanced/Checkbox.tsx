// Tremor Enhanced Checkbox [v1.0.0]
// Improvements: animated check, SVG filter for depth, better visual polish

"use client"

import * as CheckboxPrimitives from "@radix-ui/react-checkbox"
import React from "react"

import { cx, focusRing } from "@/lib/utils"

// Animated check icon with stroke-dashoffset
function IconCheck({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
	// Precalculated by .getTotalLength()
	const TOTAL_LENGTH = 11.314

	return (
		<svg
			width="12"
			height="10"
			viewBox="0 0 12 10"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			style={
				{
					"--total-length": TOTAL_LENGTH,
				} as React.CSSProperties
			}
			{...rest}
		>
			<path
				d="M1.5 5L4.5 8L10.5 2"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				className="transition-all duration-300 ease-out [stroke-dasharray:var(--total-length)] [stroke-dashoffset:var(--total-length)] group-data-[state=checked]/checkbox:[stroke-dashoffset:0]"
			/>
		</svg>
	)
}

// Animated indeterminate icon
function IconIndeterminate({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
	const TOTAL_LENGTH = 8

	return (
		<svg
			width="10"
			height="2"
			viewBox="0 0 10 2"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			style={
				{
					"--total-length": TOTAL_LENGTH,
				} as React.CSSProperties
			}
			{...rest}
		>
			<path
				d="M1 1H9"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				className="transition-all duration-300 ease-out [stroke-dasharray:var(--total-length)] [stroke-dashoffset:var(--total-length)] group-data-[state=indeterminate]/checkbox:[stroke-dashoffset:0]"
			/>
		</svg>
	)
}

// ============================================
// Checkbox Component
// ============================================
const Checkbox = React.forwardRef<
	React.ElementRef<typeof CheckboxPrimitives.Root>,
	React.ComponentPropsWithoutRef<typeof CheckboxPrimitives.Root>
>(({ className, checked, ...props }, forwardedRef) => {
	const filterId = React.useId()

	return (
		<CheckboxPrimitives.Root
			ref={forwardedRef}
			checked={checked}
			className={cx(
				"group/checkbox relative inline-flex size-5 shrink-0 items-center justify-center outline-none",
				"focus:outline-none",
				focusRing,
				className
			)}
			{...props}
		>
			{/* Background SVG with filter for depth */}
			<svg
				width="20"
				height="20"
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				className="absolute inset-0"
			>
				{/* Outer ring/background */}
				<rect
					x="2"
					y="2"
					width="16"
					height="16"
					rx="4"
					className={cx(
						"transition duration-200 ease-out",
						// unchecked
						"fill-gray-200 dark:fill-gray-700",
						// hover
						"group-hover/checkbox:fill-gray-300 dark:group-hover/checkbox:fill-gray-600",
						// focus
						"group-focus/checkbox:fill-blue-500",
						// disabled
						"group-disabled/checkbox:fill-gray-200 dark:group-disabled/checkbox:fill-gray-800",
						// checked
						"group-data-[state=checked]/checkbox:fill-blue-500",
						"group-data-[state=indeterminate]/checkbox:fill-blue-500",
						// hover when checked
						"group-hover/checkbox:group-data-[state=checked]/checkbox:fill-blue-600",
						"group-hover/checkbox:group-data-[state=indeterminate]/checkbox:fill-blue-600",
						// disabled checked
						"group-disabled/checkbox:group-data-[state=checked]/checkbox:fill-gray-300 dark:group-disabled/checkbox:group-data-[state=checked]/checkbox:fill-gray-700",
						"group-disabled/checkbox:group-data-[state=indeterminate]/checkbox:fill-gray-300 dark:group-disabled/checkbox:group-data-[state=indeterminate]/checkbox:fill-gray-700"
					)}
				/>
				{/* Inner white background with shadow filter */}
				<g filter={`url(#${filterId})`}>
					<rect
						x="3.5"
						y="3.5"
						width="13"
						height="13"
						rx="2.5"
						className={cx(
							"transition duration-200 ease-out",
							"fill-white dark:fill-gray-950",
							// disabled
							"group-disabled/checkbox:hidden",
							// checked - hide inner rect
							"group-data-[state=checked]/checkbox:opacity-0",
							"group-data-[state=indeterminate]/checkbox:opacity-0"
						)}
					/>
				</g>
				{/* Filter definition for inner shadow */}
				<defs>
					<filter
						id={filterId}
						x="1.5"
						y="3.5"
						width="17"
						height="17"
						filterUnits="userSpaceOnUse"
						colorInterpolationFilters="sRGB"
					>
						<feFlood floodOpacity="0" result="BackgroundImageFix" />
						<feColorMatrix
							in="SourceAlpha"
							type="matrix"
							values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
							result="hardAlpha"
						/>
						<feOffset dy="2" />
						<feGaussianBlur stdDeviation="1" />
						<feColorMatrix
							type="matrix"
							values="0 0 0 0 0.1 0 0 0 0 0.1 0 0 0 0 0.1 0 0 0 0.12 0"
						/>
						<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
						<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
					</filter>
				</defs>
			</svg>

			{/* Check/Indeterminate indicator */}
			<CheckboxPrimitives.Indicator forceMount className="relative z-10 text-white">
				<IconCheck
					className={cx(
						"opacity-0 transition-opacity duration-200",
						"group-data-[state=checked]/checkbox:opacity-100",
						"group-data-[state=indeterminate]/checkbox:invisible"
					)}
				/>
				<IconIndeterminate
					className={cx(
						"absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
						"invisible opacity-0 transition-opacity duration-200",
						"group-data-[state=indeterminate]/checkbox:visible group-data-[state=indeterminate]/checkbox:opacity-100"
					)}
				/>
			</CheckboxPrimitives.Indicator>
		</CheckboxPrimitives.Root>
	)
})
Checkbox.displayName = "Checkbox"

// ============================================
// Checkbox Exclude (X icon for exclusion)
// ============================================
function IconExclude({ className, ...rest }: React.SVGProps<SVGSVGElement>) {
	const TOTAL_LENGTH = 11.314

	return (
		<svg
			width="10"
			height="10"
			viewBox="0 0 10 10"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
			style={
				{
					"--total-length": TOTAL_LENGTH,
				} as React.CSSProperties
			}
			{...rest}
		>
			<path
				d="M2 2L8 8M8 2L2 8"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				className="transition-all duration-300 ease-out [stroke-dasharray:var(--total-length)] [stroke-dashoffset:var(--total-length)] group-data-[state=checked]/checkbox:[stroke-dashoffset:0]"
			/>
		</svg>
	)
}

const CheckboxExclude = React.forwardRef<
	React.ElementRef<typeof CheckboxPrimitives.Root>,
	React.ComponentPropsWithoutRef<typeof CheckboxPrimitives.Root>
>(({ className, checked, ...props }, forwardedRef) => {
	const filterId = React.useId()

	return (
		<CheckboxPrimitives.Root
			ref={forwardedRef}
			checked={checked}
			className={cx(
				"group/checkbox relative inline-flex size-5 shrink-0 items-center justify-center outline-none",
				"focus:outline-none",
				focusRing,
				className
			)}
			{...props}
		>
			{/* Background SVG */}
			<svg
				width="20"
				height="20"
				viewBox="0 0 20 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				className="absolute inset-0"
			>
				<rect
					x="2"
					y="2"
					width="16"
					height="16"
					rx="4"
					className={cx(
						"transition duration-200 ease-out",
						"fill-gray-200 dark:fill-gray-700",
						"group-hover/checkbox:fill-gray-300 dark:group-hover/checkbox:fill-gray-600",
						"group-focus/checkbox:fill-red-500",
						"group-disabled/checkbox:fill-gray-200 dark:group-disabled/checkbox:fill-gray-800",
						// checked - red for exclusion
						"group-data-[state=checked]/checkbox:fill-red-500",
						"group-hover/checkbox:group-data-[state=checked]/checkbox:fill-red-600",
						"group-disabled/checkbox:group-data-[state=checked]/checkbox:fill-gray-300 dark:group-disabled/checkbox:group-data-[state=checked]/checkbox:fill-gray-700"
					)}
				/>
				<g filter={`url(#${filterId})`}>
					<rect
						x="3.5"
						y="3.5"
						width="13"
						height="13"
						rx="2.5"
						className={cx(
							"transition duration-200 ease-out",
							"fill-white dark:fill-gray-950",
							"group-disabled/checkbox:hidden",
							"group-data-[state=checked]/checkbox:opacity-0"
						)}
					/>
				</g>
				<defs>
					<filter
						id={filterId}
						x="1.5"
						y="3.5"
						width="17"
						height="17"
						filterUnits="userSpaceOnUse"
						colorInterpolationFilters="sRGB"
					>
						<feFlood floodOpacity="0" result="BackgroundImageFix" />
						<feColorMatrix
							in="SourceAlpha"
							type="matrix"
							values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
							result="hardAlpha"
						/>
						<feOffset dy="2" />
						<feGaussianBlur stdDeviation="1" />
						<feColorMatrix
							type="matrix"
							values="0 0 0 0 0.1 0 0 0 0 0.1 0 0 0 0 0.1 0 0 0 0.12 0"
						/>
						<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
						<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
					</filter>
				</defs>
			</svg>

			{/* X indicator */}
			<CheckboxPrimitives.Indicator forceMount className="relative z-10 text-white">
				<IconExclude
					className={cx(
						"opacity-0 transition-opacity duration-200",
						"group-data-[state=checked]/checkbox:opacity-100"
					)}
				/>
			</CheckboxPrimitives.Indicator>
		</CheckboxPrimitives.Root>
	)
})
CheckboxExclude.displayName = "CheckboxExclude"

// ============================================
// Labeled Checkbox
// ============================================
interface LabeledCheckboxProps
	extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitives.Root> {
	label: string
	description?: string
}

const LabeledCheckbox = React.forwardRef<
	React.ElementRef<typeof CheckboxPrimitives.Root>,
	LabeledCheckboxProps
>(({ label, description, disabled, className, ...props }, forwardedRef) => {
	const id = React.useId()

	return (
		<div className={cx("flex items-start gap-3", className)}>
			<Checkbox ref={forwardedRef} id={id} disabled={disabled} {...props} />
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
LabeledCheckbox.displayName = "LabeledCheckbox"

// ============================================
// Checkbox Group
// ============================================
interface CheckboxGroupProps extends React.HTMLAttributes<HTMLDivElement> {
	label?: string
	orientation?: "horizontal" | "vertical"
}

function CheckboxGroup({
	children,
	label,
	orientation = "vertical",
	className,
	...rest
}: CheckboxGroupProps) {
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
CheckboxGroup.displayName = "CheckboxGroup"

export { Checkbox, CheckboxExclude, CheckboxGroup, LabeledCheckbox }
