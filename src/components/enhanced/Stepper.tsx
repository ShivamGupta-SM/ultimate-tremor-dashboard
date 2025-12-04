// Tremor Enhanced Stepper [v1.0.0]
// New component: horizontal, vertical, dot stepper, with icons and descriptions

"use client"

import { RiCheckLine } from "@remixicon/react"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const stepperVariants = tv({
	slots: {
		root: "flex",
		step: "flex",
		indicator: [
			"flex shrink-0 items-center justify-center rounded-full font-medium transition-colors",
			"border-2",
		],
		connector: "transition-colors",
		label: "font-medium text-gray-900 dark:text-gray-50",
		description: "text-gray-500 dark:text-gray-400",
	},
	variants: {
		orientation: {
			horizontal: {
				root: "flex-row items-center",
				step: "flex-col items-center",
				connector: "h-0.5 flex-1",
			},
			vertical: {
				root: "flex-col",
				step: "flex-row",
				connector: "ml-4 w-0.5 min-h-8",
			},
		},
		size: {
			small: {
				indicator: "size-8 text-sm",
				label: "text-sm",
				description: "text-xs",
			},
			medium: {
				indicator: "size-10 text-sm",
				label: "text-sm",
				description: "text-xs",
			},
			large: {
				indicator: "size-12 text-base",
				label: "text-base",
				description: "text-sm",
			},
		},
		status: {
			incomplete: {
				indicator:
					"border-gray-300 bg-white text-gray-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-400",
				connector: "bg-gray-200 dark:bg-gray-800",
			},
			current: {
				indicator: "border-blue-500 bg-blue-500 text-white",
				connector: "bg-gray-200 dark:bg-gray-800",
			},
			complete: {
				indicator: "border-blue-500 bg-blue-500 text-white",
				connector: "bg-blue-500",
			},
		},
	},
	defaultVariants: {
		orientation: "horizontal",
		size: "medium",
		status: "incomplete",
	},
})

type StepperVariantProps = VariantProps<typeof stepperVariants>

// ============================================
// Stepper Context
// ============================================
interface StepperContextType {
	currentStep: number
	orientation: StepperVariantProps["orientation"]
	size: StepperVariantProps["size"]
}

const StepperContext = React.createContext<StepperContextType>({
	currentStep: 0,
	orientation: "horizontal",
	size: "medium",
})

const useStepperContext = () => React.useContext(StepperContext)

// ============================================
// Step Item
// ============================================
interface StepProps {
	step: number
	label?: string
	description?: string
	icon?: React.ReactNode
}

function Step({ step, label, description, icon }: StepProps) {
	const { currentStep, orientation, size } = useStepperContext()

	const status: StepperVariantProps["status"] =
		step < currentStep ? "complete" : step === currentStep ? "current" : "incomplete"

	const {
		indicator,
		label: labelClass,
		description: descClass,
	} = stepperVariants({
		orientation,
		size,
		status,
	})

	return (
		<div
			className={cx(
				"flex",
				orientation === "horizontal" ? "flex-col items-center" : "flex-row gap-3"
			)}
		>
			<div className={indicator()}>
				{status === "complete" ? <RiCheckLine className="size-5" /> : icon ? icon : step + 1}
			</div>
			{(label || description) && (
				<div
					className={cx(
						"flex flex-col",
						orientation === "horizontal" ? "mt-2 items-center text-center" : "justify-center"
					)}
				>
					{label && <span className={labelClass()}>{label}</span>}
					{description && <span className={descClass()}>{description}</span>}
				</div>
			)}
		</div>
	)
}
Step.displayName = "Step"

// ============================================
// Horizontal Stepper
// ============================================
interface HorizontalStepperProps extends React.HTMLAttributes<HTMLDivElement> {
	steps: Array<{ label?: string; description?: string; icon?: React.ReactNode }>
	currentStep: number
	size?: StepperVariantProps["size"]
}

function HorizontalStepper({
	steps,
	currentStep,
	size = "medium",
	className,
	...props
}: HorizontalStepperProps) {
	const { connector } = stepperVariants({ orientation: "horizontal", size })

	return (
		<StepperContext.Provider value={{ currentStep, orientation: "horizontal", size }}>
			<div className={cx("flex w-full items-start", className)} {...props}>
				{steps.map((step, index) => (
					<React.Fragment key={index}>
						<Step step={index} label={step.label} description={step.description} icon={step.icon} />
						{index < steps.length - 1 && (
							<div
								className={cx(
									connector(),
									"mx-2 mt-5",
									index < currentStep ? "bg-blue-500" : "bg-gray-200 dark:bg-gray-800"
								)}
							/>
						)}
					</React.Fragment>
				))}
			</div>
		</StepperContext.Provider>
	)
}
HorizontalStepper.displayName = "HorizontalStepper"

// ============================================
// Vertical Stepper
// ============================================
interface VerticalStepperProps extends React.HTMLAttributes<HTMLDivElement> {
	steps: Array<{
		label?: string
		description?: string
		icon?: React.ReactNode
		content?: React.ReactNode
	}>
	currentStep: number
	size?: StepperVariantProps["size"]
}

function VerticalStepper({
	steps,
	currentStep,
	size = "medium",
	className,
	...props
}: VerticalStepperProps) {
	const { connector } = stepperVariants({ orientation: "vertical", size })

	return (
		<StepperContext.Provider value={{ currentStep, orientation: "vertical", size }}>
			<div className={cx("flex flex-col", className)} {...props}>
				{steps.map((step, index) => (
					<div key={index} className="flex flex-col">
						<Step step={index} label={step.label} description={step.description} icon={step.icon} />
						{index < steps.length - 1 && (
							<div
								className={cx(
									connector(),
									"my-2",
									index < currentStep ? "bg-blue-500" : "bg-gray-200 dark:bg-gray-800"
								)}
							>
								{step.content && index === currentStep && (
									<div className="ml-8 py-4">{step.content}</div>
								)}
							</div>
						)}
					</div>
				))}
			</div>
		</StepperContext.Provider>
	)
}
VerticalStepper.displayName = "VerticalStepper"

// ============================================
// Dot Stepper (minimal)
// ============================================
interface DotStepperProps extends React.HTMLAttributes<HTMLDivElement> {
	steps: number
	currentStep: number
	size?: "small" | "medium" | "large"
	onStepClick?: (step: number) => void
}

function DotStepper({
	steps,
	currentStep,
	size = "medium",
	onStepClick,
	className,
	...props
}: DotStepperProps) {
	const sizeClasses = {
		small: "size-2",
		medium: "size-2.5",
		large: "size-3",
	}

	const gapClasses = {
		small: "gap-1.5",
		medium: "gap-2",
		large: "gap-2.5",
	}

	return (
		<div className={cx("flex items-center", gapClasses[size], className)} {...props}>
			{Array.from({ length: steps }).map((_, index) => (
				<button
					key={index}
					type="button"
					onClick={() => onStepClick?.(index)}
					disabled={!onStepClick}
					className={cx(
						"rounded-full transition-all duration-200",
						sizeClasses[size],
						index === currentStep
							? "scale-125 bg-blue-500"
							: index < currentStep
								? "bg-blue-300 dark:bg-blue-700"
								: "bg-gray-300 dark:bg-gray-700",
						onStepClick && "cursor-pointer hover:scale-110"
					)}
					aria-label={`Step ${index + 1}`}
					aria-current={index === currentStep ? "step" : undefined}
				/>
			))}
		</div>
	)
}
DotStepper.displayName = "DotStepper"

// ============================================
// Progress Stepper (with progress bar)
// ============================================
interface ProgressStepperProps extends React.HTMLAttributes<HTMLDivElement> {
	steps: string[]
	currentStep: number
	showLabels?: boolean
}

function ProgressStepper({
	steps,
	currentStep,
	showLabels = true,
	className,
	...props
}: ProgressStepperProps) {
	const progress = (currentStep / (steps.length - 1)) * 100

	return (
		<div className={cx("w-full", className)} {...props}>
			{/* Progress bar */}
			<div className="relative h-1 w-full rounded-full bg-gray-200 dark:bg-gray-800">
				<div
					className="absolute left-0 top-0 h-full rounded-full bg-blue-500 transition-all duration-300"
					style={{ width: `${progress}%` }}
				/>
				{/* Step dots on the bar */}
				<div className="absolute inset-0 flex items-center justify-between">
					{steps.map((_, index) => (
						<div
							key={index}
							className={cx(
								"size-3 rounded-full border-2 border-white transition-colors dark:border-gray-950",
								index <= currentStep ? "bg-blue-500" : "bg-gray-300 dark:bg-gray-700"
							)}
						/>
					))}
				</div>
			</div>
			{/* Labels */}
			{showLabels && (
				<div className="mt-2 flex justify-between">
					{steps.map((step, index) => (
						<span
							key={index}
							className={cx(
								"text-xs",
								index <= currentStep
									? "font-medium text-gray-900 dark:text-gray-50"
									: "text-gray-500 dark:text-gray-400"
							)}
						>
							{step}
						</span>
					))}
				</div>
			)}
		</div>
	)
}
ProgressStepper.displayName = "ProgressStepper"

// ============================================
// Simple Stepper (number-based)
// ============================================
interface SimpleStepperProps extends React.HTMLAttributes<HTMLDivElement> {
	totalSteps: number
	currentStep: number
	label?: string
}

function SimpleStepper({
	totalSteps,
	currentStep,
	label = "Step",
	className,
	...props
}: SimpleStepperProps) {
	return (
		<div className={cx("flex items-center gap-2", className)} {...props}>
			<span className="text-sm font-medium text-gray-900 dark:text-gray-50">
				{label} {currentStep + 1} of {totalSteps}
			</span>
			<div className="flex gap-1">
				{Array.from({ length: totalSteps }).map((_, index) => (
					<div
						key={index}
						className={cx(
							"h-1 w-6 rounded-full transition-colors",
							index <= currentStep ? "bg-blue-500" : "bg-gray-200 dark:bg-gray-800"
						)}
					/>
				))}
			</div>
		</div>
	)
}
SimpleStepper.displayName = "SimpleStepper"

export {
	DotStepper,
	HorizontalStepper,
	ProgressStepper,
	SimpleStepper,
	Step,
	stepperVariants,
	VerticalStepper,
	type StepProps,
}
