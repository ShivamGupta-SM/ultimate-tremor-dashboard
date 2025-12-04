// Tremor Enhanced Badge [v1.0.0]
// Improvements: sizes, colors, variants, icon/dot slots, removable, count, group

"use client"

import { RiCloseLine } from "@remixicon/react"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const badgeVariants = tv({
	slots: {
		root: "inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition duration-200 ease-out",
		icon: "shrink-0 fill-current [&>svg]:size-full [&>svg]:fill-current",
		dot: [
			"dot",
			"flex items-center justify-center",
			"before:size-1.5 before:rounded-full before:bg-current",
		],
	},
	variants: {
		size: {
			small: {
				root: "h-5 gap-1 px-2 text-xs leading-5",
				icon: "size-3",
				dot: "size-3",
			},
			medium: {
				root: "h-6 gap-1.5 px-2.5 text-xs leading-6",
				icon: "size-3.5",
				dot: "size-3.5",
			},
			large: {
				root: "h-7 gap-2 px-3 text-sm leading-7",
				icon: "size-4",
				dot: "size-4",
			},
		},
		variant: {
			filled: {},
			light: {},
			outline: {
				root: "ring-1 ring-inset ring-current",
			},
		},
		color: {
			gray: {},
			blue: {},
			green: {},
			red: {},
			yellow: {},
			orange: {},
			purple: {},
			pink: {},
			cyan: {},
		},
		disabled: {
			true: {
				root: "pointer-events-none opacity-50",
			},
		},
		square: {
			true: {},
		},
	},
	compoundVariants: [
		// #region variant=filled
		{
			variant: "filled",
			color: "gray",
			class: {
				root: "bg-gray-600 text-white dark:bg-gray-500",
			},
		},
		{
			variant: "filled",
			color: "blue",
			class: {
				root: "bg-blue-500 text-white dark:bg-blue-500",
			},
		},
		{
			variant: "filled",
			color: "green",
			class: {
				root: "bg-emerald-500 text-white dark:bg-emerald-500",
			},
		},
		{
			variant: "filled",
			color: "red",
			class: {
				root: "bg-red-500 text-white dark:bg-red-500",
			},
		},
		{
			variant: "filled",
			color: "yellow",
			class: {
				root: "bg-yellow-500 text-white dark:bg-yellow-500",
			},
		},
		{
			variant: "filled",
			color: "orange",
			class: {
				root: "bg-orange-500 text-white dark:bg-orange-500",
			},
		},
		{
			variant: "filled",
			color: "purple",
			class: {
				root: "bg-purple-500 text-white dark:bg-purple-500",
			},
		},
		{
			variant: "filled",
			color: "pink",
			class: {
				root: "bg-pink-500 text-white dark:bg-pink-500",
			},
		},
		{
			variant: "filled",
			color: "cyan",
			class: {
				root: "bg-cyan-500 text-white dark:bg-cyan-500",
			},
		},
		// #endregion

		// #region variant=light
		{
			variant: "light",
			color: "gray",
			class: {
				root: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
			},
		},
		{
			variant: "light",
			color: "blue",
			class: {
				root: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
			},
		},
		{
			variant: "light",
			color: "green",
			class: {
				root: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
			},
		},
		{
			variant: "light",
			color: "red",
			class: {
				root: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
			},
		},
		{
			variant: "light",
			color: "yellow",
			class: {
				root: "bg-yellow-50 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
			},
		},
		{
			variant: "light",
			color: "orange",
			class: {
				root: "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
			},
		},
		{
			variant: "light",
			color: "purple",
			class: {
				root: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
			},
		},
		{
			variant: "light",
			color: "pink",
			class: {
				root: "bg-pink-50 text-pink-700 dark:bg-pink-950 dark:text-pink-300",
			},
		},
		{
			variant: "light",
			color: "cyan",
			class: {
				root: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300",
			},
		},
		// #endregion

		// #region variant=outline
		{
			variant: "outline",
			color: "gray",
			class: {
				root: "text-gray-600 dark:text-gray-400",
			},
		},
		{
			variant: "outline",
			color: "blue",
			class: {
				root: "text-blue-600 dark:text-blue-400",
			},
		},
		{
			variant: "outline",
			color: "green",
			class: {
				root: "text-emerald-600 dark:text-emerald-400",
			},
		},
		{
			variant: "outline",
			color: "red",
			class: {
				root: "text-red-600 dark:text-red-400",
			},
		},
		{
			variant: "outline",
			color: "yellow",
			class: {
				root: "text-yellow-600 dark:text-yellow-400",
			},
		},
		{
			variant: "outline",
			color: "orange",
			class: {
				root: "text-orange-600 dark:text-orange-400",
			},
		},
		{
			variant: "outline",
			color: "purple",
			class: {
				root: "text-purple-600 dark:text-purple-400",
			},
		},
		{
			variant: "outline",
			color: "pink",
			class: {
				root: "text-pink-600 dark:text-pink-400",
			},
		},
		{
			variant: "outline",
			color: "cyan",
			class: {
				root: "text-cyan-600 dark:text-cyan-400",
			},
		},
		// #endregion

		// #region square
		{
			size: "small",
			square: true,
			class: {
				root: "min-w-5 px-1",
			},
		},
		{
			size: "medium",
			square: true,
			class: {
				root: "min-w-6 px-1.5",
			},
		},
		{
			size: "large",
			square: true,
			class: {
				root: "min-w-7 px-1.5",
			},
		},
		// #endregion
	],
	defaultVariants: {
		variant: "light",
		size: "small",
		color: "gray",
	},
})

type BadgeVariantProps = VariantProps<typeof badgeVariants>

// ============================================
// Badge Root
// ============================================
interface BadgeProps
	extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color">,
		BadgeVariantProps {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
	({ className, size, variant, color, disabled, square, children, ...props }, forwardedRef) => {
		const { root } = badgeVariants({ size, variant, color, disabled, square })

		return (
			<span ref={forwardedRef} className={root({ class: className })} {...props}>
				{children}
			</span>
		)
	}
)
Badge.displayName = "Badge"

// ============================================
// Badge Icon
// ============================================
function BadgeIcon<T extends React.ElementType = "span">({
	as,
	className,
	size,
	variant,
	color,
	...rest
}: {
	as?: T
	className?: string
} & BadgeVariantProps &
	Omit<React.ComponentPropsWithoutRef<T>, "as" | "className">) {
	const Component = as || "span"
	const { icon } = badgeVariants({ size, variant, color })

	return <Component className={icon({ class: className })} aria-hidden="true" {...rest} />
}
BadgeIcon.displayName = "BadgeIcon"

// ============================================
// Badge Dot (status indicator)
// ============================================
function BadgeDot({
	className,
	size,
	variant,
	color,
	...rest
}: React.HTMLAttributes<HTMLSpanElement> & BadgeVariantProps) {
	const { dot } = badgeVariants({ size, variant, color })

	return <span className={dot({ class: className })} aria-hidden="true" {...rest} />
}
BadgeDot.displayName = "BadgeDot"

// ============================================
// Removable Badge
// ============================================
interface RemovableBadgeProps extends Omit<BadgeProps, "square"> {
	onRemove?: () => void
	removeAriaLabel?: string
}

function RemovableBadge({
	children,
	size = "small",
	variant = "light",
	color = "gray",
	disabled,
	className,
	onRemove,
	removeAriaLabel = "Remove",
	...rest
}: RemovableBadgeProps) {
	const [isVisible, setIsVisible] = React.useState(true)
	const [isExiting, setIsExiting] = React.useState(false)
	const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
	const { root, icon } = badgeVariants({ size, variant, color, disabled })

	// Cleanup timeout on unmount to prevent memory leaks
	React.useEffect(() => {
		return () => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current)
			}
		}
	}, [])

	const handleRemove = React.useCallback(() => {
		setIsExiting(true)
		timeoutRef.current = setTimeout(() => {
			setIsVisible(false)
			onRemove?.()
		}, 150)
	}, [onRemove])

	if (!isVisible) return null

	return (
		<span
			className={cx(
				root({ class: className }),
				"pr-1 transition-all duration-150 ease-out",
				isExiting && "scale-95 opacity-0"
			)}
			{...rest}
		>
			{children}
			<button
				type="button"
				onClick={handleRemove}
				disabled={disabled ?? false}
				className={cx(
					icon(),
					"ml-0.5 cursor-pointer rounded-full opacity-60 transition-opacity hover:opacity-100",
					"focus:outline-none focus-visible:ring-1 focus-visible:ring-current",
					disabled && "cursor-not-allowed opacity-30"
				)}
				aria-label={removeAriaLabel}
			>
				<RiCloseLine className="size-full" />
			</button>
		</span>
	)
}
RemovableBadge.displayName = "RemovableBadge"

// ============================================
// Count Badge (for notifications)
// ============================================
interface CountBadgeProps extends Omit<BadgeProps, "children" | "square"> {
	count: number
	max?: number
	showZero?: boolean
}

function CountBadge({
	count,
	max = 99,
	showZero = false,
	size = "small",
	variant = "filled",
	color = "red",
	className,
	...rest
}: CountBadgeProps) {
	const { root } = badgeVariants({ size, variant, color, square: true })

	if (count === 0 && !showZero) return null

	const displayCount = count > max ? `${max}+` : count.toString()

	return (
		<span className={root({ class: className })} {...rest}>
			{displayCount}
		</span>
	)
}
CountBadge.displayName = "CountBadge"

// ============================================
// Badge Group
// ============================================
interface BadgeGroupProps extends React.HTMLAttributes<HTMLDivElement> {
	gap?: "xs" | "sm" | "md"
	wrap?: boolean
	maxVisible?: number
	renderOverflow?: (count: number) => React.ReactNode
}

function BadgeGroup({
	children,
	className,
	gap = "sm",
	wrap = true,
	maxVisible,
	renderOverflow,
	...rest
}: BadgeGroupProps) {
	const gapClasses = {
		xs: "gap-1",
		sm: "gap-1.5",
		md: "gap-2",
	}

	const childArray = React.Children.toArray(children)
	const visibleChildren = maxVisible ? childArray.slice(0, maxVisible) : childArray
	const overflowCount = maxVisible ? Math.max(0, childArray.length - maxVisible) : 0

	return (
		<div
			className={cx("inline-flex items-center", gapClasses[gap], wrap && "flex-wrap", className)}
			role="group"
			{...rest}
		>
			{visibleChildren}
			{overflowCount > 0 && renderOverflow && renderOverflow(overflowCount)}
		</div>
	)
}
BadgeGroup.displayName = "BadgeGroup"

export {
	Badge,
	BadgeDot,
	BadgeGroup,
	BadgeIcon,
	CountBadge,
	RemovableBadge,
	badgeVariants,
	type BadgeProps,
}
