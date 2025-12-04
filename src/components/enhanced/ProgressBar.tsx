// Tremor Enhanced ProgressBar [v1.0.0]
// Improvements: sizes, indeterminate mode, labeled progress, stepped progress, circular progress

"use client"

import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const progressBarVariants = tv({
	slots: {
		root: "w-full overflow-hidden rounded-full",
		bar: "h-full rounded-full transition-all duration-300 ease-out",
		indeterminate: "h-full w-2/5 rounded-full animate-progress-indeterminate",
	},
	variants: {
		size: {
			xs: { root: "h-1" },
			small: { root: "h-1.5" },
			medium: { root: "h-2" },
			large: { root: "h-3" },
		},
		color: {
			blue: {
				root: "bg-blue-100 dark:bg-blue-950",
				bar: "bg-blue-500",
				indeterminate: "bg-blue-500",
			},
			green: {
				root: "bg-emerald-100 dark:bg-emerald-950",
				bar: "bg-emerald-500",
				indeterminate: "bg-emerald-500",
			},
			red: {
				root: "bg-red-100 dark:bg-red-950",
				bar: "bg-red-500",
				indeterminate: "bg-red-500",
			},
			orange: {
				root: "bg-orange-100 dark:bg-orange-950",
				bar: "bg-orange-500",
				indeterminate: "bg-orange-500",
			},
			yellow: {
				root: "bg-yellow-100 dark:bg-yellow-950",
				bar: "bg-yellow-500",
				indeterminate: "bg-yellow-500",
			},
			purple: {
				root: "bg-purple-100 dark:bg-purple-950",
				bar: "bg-purple-500",
				indeterminate: "bg-purple-500",
			},
			gray: {
				root: "bg-gray-200 dark:bg-gray-800",
				bar: "bg-gray-500",
				indeterminate: "bg-gray-500",
			},
		},
	},
	defaultVariants: {
		size: "medium",
		color: "blue",
	},
})

type ProgressBarVariantProps = VariantProps<typeof progressBarVariants>

// ============================================
// Base ProgressBar
// ============================================
interface ProgressBarProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "color">,
		ProgressBarVariantProps {
	value?: number
	max?: number
	isIndeterminate?: boolean
	showAnimation?: boolean
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
	(
		{
			value = 0,
			max = 100,
			isIndeterminate = false,
			showAnimation = true,
			size,
			color,
			className,
			...props
		},
		forwardedRef
	) => {
		const safeValue = Math.min(max, Math.max(value, 0))
		const percentage = (safeValue / max) * 100
		const { root, bar, indeterminate } = progressBarVariants({ size, color })

		return (
			<div
				ref={forwardedRef}
				role="progressbar"
				aria-valuenow={isIndeterminate ? undefined : safeValue}
				aria-valuemin={0}
				aria-valuemax={max}
				aria-busy={isIndeterminate}
				className={root({ class: className })}
				{...props}
			>
				{isIndeterminate ? (
					<div className={indeterminate()} />
				) : (
					<div
						className={cx(bar(), !showAnimation && "transition-none")}
						style={{ width: `${percentage}%` }}
					/>
				)}
			</div>
		)
	}
)
ProgressBar.displayName = "ProgressBar"

// ============================================
// ProgressBar with Label
// ============================================
interface ProgressBarWithLabelProps extends ProgressBarProps {
	label?: string
	showPercentage?: boolean
	labelPosition?: "top" | "bottom" | "inline"
}

function ProgressBarWithLabel({
	label,
	showPercentage = true,
	labelPosition = "top",
	value = 0,
	max = 100,
	className,
	...props
}: ProgressBarWithLabelProps) {
	const percentage = Math.round((Math.min(max, Math.max(value, 0)) / max) * 100)

	const labelContent = (
		<div
			className={cx(
				"flex items-center justify-between text-sm",
				labelPosition === "inline" && "gap-3"
			)}
		>
			{label && <span className="text-gray-600 dark:text-gray-400">{label}</span>}
			{showPercentage && (
				<span className="font-medium tabular-nums text-gray-900 dark:text-gray-50">
					{percentage}%
				</span>
			)}
		</div>
	)

	if (labelPosition === "inline") {
		return (
			<div className={cx("flex items-center gap-3", className)}>
				<ProgressBar value={value} max={max} className="flex-1" {...props} />
				{labelContent}
			</div>
		)
	}

	return (
		<div className={cx("flex flex-col gap-1.5", className)}>
			{labelPosition === "top" && labelContent}
			<ProgressBar value={value} max={max} {...props} />
			{labelPosition === "bottom" && labelContent}
		</div>
	)
}
ProgressBarWithLabel.displayName = "ProgressBarWithLabel"

// ============================================
// Stepped ProgressBar
// ============================================
interface ProgressBarStepsProps extends Omit<ProgressBarProps, "value" | "max"> {
	steps: number
	currentStep: number
	labels?: string[]
}

function ProgressBarSteps({
	steps,
	currentStep,
	labels,
	size,
	color,
	className,
	...props
}: ProgressBarStepsProps) {
	const { root, bar } = progressBarVariants({ size, color })

	return (
		<div className={cx("flex flex-col gap-2", className)}>
			<div className="flex gap-1">
				{Array.from({ length: steps }).map((_, index) => (
					<div
						key={index}
						className={cx(root(), "flex-1")}
						role="progressbar"
						aria-valuenow={index < currentStep ? 100 : 0}
						aria-valuemin={0}
						aria-valuemax={100}
						{...props}
					>
						<div
							className={cx(bar(), "transition-all duration-300")}
							style={{ width: index < currentStep ? "100%" : "0%" }}
						/>
					</div>
				))}
			</div>
			{labels && labels.length > 0 && (
				<div className="flex justify-between text-xs">
					{labels.map((label, index) => (
						<span
							key={index}
							className={cx(
								"text-gray-500 dark:text-gray-400",
								index < currentStep && "font-medium text-gray-900 dark:text-gray-50"
							)}
						>
							{label}
						</span>
					))}
				</div>
			)}
		</div>
	)
}
ProgressBarSteps.displayName = "ProgressBarSteps"

// ============================================
// Gradient ProgressBar
// ============================================
interface GradientProgressBarProps extends Omit<ProgressBarProps, "color"> {
	gradientFrom?: string
	gradientTo?: string
}

function GradientProgressBar({
	value = 0,
	max = 100,
	gradientFrom = "from-blue-500",
	gradientTo = "to-purple-500",
	size,
	className,
	...props
}: GradientProgressBarProps) {
	const safeValue = Math.min(max, Math.max(value, 0))
	const percentage = (safeValue / max) * 100
	const { root } = progressBarVariants({ size, color: "gray" })

	return (
		<div
			role="progressbar"
			aria-valuenow={safeValue}
			aria-valuemin={0}
			aria-valuemax={max}
			className={root({ class: className })}
			{...props}
		>
			<div
				className={cx(
					"h-full rounded-full bg-gradient-to-r transition-all duration-300 ease-out",
					gradientFrom,
					gradientTo
				)}
				style={{ width: `${percentage}%` }}
			/>
		</div>
	)
}
GradientProgressBar.displayName = "GradientProgressBar"

// ============================================
// Circular Progress
// ============================================
interface CircularProgressProps extends ProgressBarVariantProps {
	value?: number
	max?: number
	size?: "small" | "medium" | "large"
	strokeWidth?: number
	showValue?: boolean
	className?: string
}

function CircularProgress({
	value = 0,
	max = 100,
	size = "medium",
	color = "blue",
	strokeWidth,
	showValue = true,
	className,
}: CircularProgressProps) {
	const safeValue = Math.min(max, Math.max(value, 0))
	const percentage = (safeValue / max) * 100

	const sizeConfig = {
		small: { size: 40, stroke: strokeWidth || 4, textSize: "text-xs" },
		medium: { size: 64, stroke: strokeWidth || 6, textSize: "text-sm" },
		large: { size: 96, stroke: strokeWidth || 8, textSize: "text-lg" },
	}

	const config = sizeConfig[size]
	const radius = (config.size - config.stroke) / 2
	const circumference = 2 * Math.PI * radius
	const offset = circumference - (percentage / 100) * circumference

	const colorClasses = {
		blue: "stroke-blue-500",
		green: "stroke-emerald-500",
		red: "stroke-red-500",
		orange: "stroke-orange-500",
		yellow: "stroke-yellow-500",
		purple: "stroke-purple-500",
		gray: "stroke-gray-500",
	}

	return (
		<div className={cx("relative inline-flex items-center justify-center", className)}>
			<svg width={config.size} height={config.size} className="-rotate-90">
				{/* Background circle */}
				<circle
					cx={config.size / 2}
					cy={config.size / 2}
					r={radius}
					fill="none"
					strokeWidth={config.stroke}
					className="stroke-gray-200 dark:stroke-gray-800"
				/>
				{/* Progress circle */}
				<circle
					cx={config.size / 2}
					cy={config.size / 2}
					r={radius}
					fill="none"
					strokeWidth={config.stroke}
					strokeLinecap="round"
					strokeDasharray={circumference}
					strokeDashoffset={offset}
					className={cx(colorClasses[color || "blue"], "transition-all duration-300 ease-out")}
				/>
			</svg>
			{showValue && (
				<span
					className={cx(
						"absolute font-medium tabular-nums text-gray-900 dark:text-gray-50",
						config.textSize
					)}
				>
					{Math.round(percentage)}%
				</span>
			)}
		</div>
	)
}
CircularProgress.displayName = "CircularProgress"

// ============================================
// Multi-segment ProgressBar
// ============================================
interface ProgressSegment {
	value: number
	color: ProgressBarVariantProps["color"]
	label?: string
}

interface MultiProgressBarProps extends Omit<ProgressBarProps, "value" | "color"> {
	segments: ProgressSegment[]
	showLegend?: boolean
}

function MultiProgressBar({
	segments,
	max = 100,
	size,
	showLegend = false,
	className,
	...props
}: MultiProgressBarProps) {
	const { root } = progressBarVariants({ size, color: "gray" })
	const total = segments.reduce((sum, seg) => sum + seg.value, 0)

	const colorBgClasses: Record<string, string> = {
		blue: "bg-blue-500",
		green: "bg-emerald-500",
		red: "bg-red-500",
		orange: "bg-orange-500",
		yellow: "bg-yellow-500",
		purple: "bg-purple-500",
		gray: "bg-gray-500",
	}

	return (
		<div className={cx("flex flex-col gap-2", className)}>
			<div className={root()} {...props}>
				<div className="flex h-full">
					{segments.map((segment, index) => {
						const width = (segment.value / max) * 100
						return (
							<div
								key={index}
								className={cx(
									"h-full transition-all duration-300",
									colorBgClasses[segment.color || "blue"],
									index === 0 && "rounded-l-full",
									index === segments.length - 1 && "rounded-r-full"
								)}
								style={{ width: `${width}%` }}
							/>
						)
					})}
				</div>
			</div>
			{showLegend && (
				<div className="flex flex-wrap gap-4">
					{segments.map((segment, index) => (
						<div key={index} className="flex items-center gap-2">
							<div className={cx("size-3 rounded-full", colorBgClasses[segment.color || "blue"])} />
							<span className="text-xs text-gray-600 dark:text-gray-400">
								{segment.label || `Segment ${index + 1}`}: {segment.value}
							</span>
						</div>
					))}
				</div>
			)}
		</div>
	)
}
MultiProgressBar.displayName = "MultiProgressBar"

export {
	CircularProgress,
	GradientProgressBar,
	MultiProgressBar,
	ProgressBar,
	progressBarVariants,
	ProgressBarSteps,
	ProgressBarWithLabel,
	type ProgressBarProps,
}
