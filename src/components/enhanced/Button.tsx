// Tremor Enhanced Button [v1.0.0]
// Improvements: sizes, modes, icon support, compound variants

import { Slot } from "@radix-ui/react-slot"
import { RiLoader2Fill } from "@remixicon/react"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusRing } from "@/lib/utils"

const buttonVariants = tv({
	slots: {
		root: [
			// base
			"group relative inline-flex cursor-pointer items-center justify-center whitespace-nowrap outline-none",
			"transition duration-200 ease-out",
			// focus
			focusRing,
			// disabled
			"disabled:pointer-events-none disabled:shadow-none",
		],
		icon: [
			// base
			"flex size-5 shrink-0 items-center justify-center",
		],
		spinner: ["animate-spin"],
	},
	variants: {
		variant: {
			primary: {},
			secondary: {},
			destructive: {},
		},
		mode: {
			filled: {},
			stroke: {
				root: "ring-1 ring-inset",
			},
			lighter: {},
			ghost: {},
		},
		size: {
			large: {
				root: "h-11 gap-3 rounded-lg px-4 text-sm font-medium",
				icon: "-mx-1",
			},
			medium: {
				root: "h-10 gap-3 rounded-md px-3.5 text-sm font-medium",
				icon: "-mx-1",
			},
			small: {
				root: "h-9 gap-2.5 rounded-md px-3 text-sm font-medium",
				icon: "-mx-0.5",
			},
			xsmall: {
				root: "h-8 gap-2 rounded-md px-2.5 text-xs font-medium",
				icon: "-mx-0.5",
			},
		},
		isLoading: {
			true: {
				root: "pointer-events-none opacity-80",
			},
		},
	},
	compoundVariants: [
		// #region variant=primary
		{
			variant: "primary",
			mode: "filled",
			class: {
				root: [
					// base
					"border-transparent bg-blue-500 text-white shadow-xs",
					// hover
					"hover:bg-blue-600",
					// dark
					"dark:bg-blue-500 dark:hover:bg-blue-600",
					// disabled
					"disabled:bg-blue-300 disabled:text-white",
					"disabled:dark:bg-blue-800 disabled:dark:text-blue-400",
				],
			},
		},
		{
			variant: "primary",
			mode: "stroke",
			class: {
				root: [
					// base
					"bg-white text-blue-500 ring-blue-500",
					// hover
					"hover:bg-blue-50 hover:ring-blue-600",
					// dark
					"dark:bg-gray-950 dark:text-blue-400 dark:ring-blue-400",
					"dark:hover:bg-blue-950/50",
					// disabled
					"disabled:text-blue-300 disabled:ring-blue-200",
					"disabled:dark:text-blue-700 disabled:dark:ring-blue-800",
				],
			},
		},
		{
			variant: "primary",
			mode: "lighter",
			class: {
				root: [
					// base
					"bg-blue-50 text-blue-600",
					// hover
					"hover:bg-blue-100",
					// dark
					"dark:bg-blue-950/50 dark:text-blue-400",
					"dark:hover:bg-blue-950",
					// disabled
					"disabled:bg-blue-50 disabled:text-blue-300",
					"disabled:dark:bg-blue-950/30 disabled:dark:text-blue-700",
				],
			},
		},
		{
			variant: "primary",
			mode: "ghost",
			class: {
				root: [
					// base
					"bg-transparent text-blue-500",
					// hover
					"hover:bg-blue-50",
					// dark
					"dark:text-blue-400 dark:hover:bg-blue-950/50",
					// disabled
					"disabled:text-blue-300",
					"disabled:dark:text-blue-700",
				],
			},
		},
		// #endregion

		// #region variant=secondary
		{
			variant: "secondary",
			mode: "filled",
			class: {
				root: [
					// base
					"bg-gray-900 text-white shadow-xs",
					// hover
					"hover:bg-gray-800",
					// dark
					"dark:bg-gray-50 dark:text-gray-900",
					"dark:hover:bg-gray-200",
					// disabled
					"disabled:bg-gray-200 disabled:text-gray-400",
					"disabled:dark:bg-gray-800 disabled:dark:text-gray-600",
				],
			},
		},
		{
			variant: "secondary",
			mode: "stroke",
			class: {
				root: [
					// base
					"bg-white text-gray-700 shadow-xs ring-gray-300",
					// hover
					"hover:bg-gray-50 hover:text-gray-900",
					// dark
					"dark:bg-gray-950 dark:text-gray-300 dark:ring-gray-800",
					"dark:hover:bg-gray-900 dark:hover:text-gray-50",
					// disabled
					"disabled:text-gray-400 disabled:ring-gray-200",
					"disabled:dark:text-gray-600 disabled:dark:ring-gray-800",
				],
			},
		},
		{
			variant: "secondary",
			mode: "lighter",
			class: {
				root: [
					// base
					"bg-gray-100 text-gray-700",
					// hover
					"hover:bg-gray-200 hover:text-gray-900",
					// dark
					"dark:bg-gray-800 dark:text-gray-300",
					"dark:hover:bg-gray-700 dark:hover:text-gray-50",
					// disabled
					"disabled:bg-gray-100 disabled:text-gray-400",
					"disabled:dark:bg-gray-900 disabled:dark:text-gray-600",
				],
			},
		},
		{
			variant: "secondary",
			mode: "ghost",
			class: {
				root: [
					// base
					"bg-transparent text-gray-700",
					// hover
					"hover:bg-gray-100 hover:text-gray-900",
					// dark
					"dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-50",
					// disabled
					"disabled:text-gray-400",
					"disabled:dark:text-gray-600",
				],
			},
		},
		// #endregion

		// #region variant=destructive
		{
			variant: "destructive",
			mode: "filled",
			class: {
				root: [
					// base
					"bg-red-600 text-white shadow-xs",
					// hover
					"hover:bg-red-700",
					// dark
					"dark:bg-red-600 dark:hover:bg-red-700",
					// disabled
					"disabled:bg-red-300 disabled:text-white",
					"disabled:dark:bg-red-950 disabled:dark:text-red-400",
				],
			},
		},
		{
			variant: "destructive",
			mode: "stroke",
			class: {
				root: [
					// base
					"bg-white text-red-600 ring-red-600",
					// hover
					"hover:bg-red-50 hover:ring-red-700",
					// dark
					"dark:bg-gray-950 dark:text-red-400 dark:ring-red-400",
					"dark:hover:bg-red-950/50",
					// disabled
					"disabled:text-red-300 disabled:ring-red-200",
					"disabled:dark:text-red-700 disabled:dark:ring-red-800",
				],
			},
		},
		{
			variant: "destructive",
			mode: "lighter",
			class: {
				root: [
					// base
					"bg-red-50 text-red-600",
					// hover
					"hover:bg-red-100",
					// dark
					"dark:bg-red-950/50 dark:text-red-400",
					"dark:hover:bg-red-950",
					// disabled
					"disabled:bg-red-50 disabled:text-red-300",
					"disabled:dark:bg-red-950/30 disabled:dark:text-red-700",
				],
			},
		},
		{
			variant: "destructive",
			mode: "ghost",
			class: {
				root: [
					// base
					"bg-transparent text-red-600",
					// hover
					"hover:bg-red-50",
					// dark
					"dark:text-red-400 dark:hover:bg-red-950/50",
					// disabled
					"disabled:text-red-300",
					"disabled:dark:text-red-700",
				],
			},
		},
		// #endregion
	],
	defaultVariants: {
		variant: "primary",
		mode: "filled",
		size: "medium",
	},
})

type ButtonSharedProps = VariantProps<typeof buttonVariants>

interface ButtonProps
	extends React.ComponentPropsWithoutRef<"button">,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean
	isLoading?: boolean
	loadingText?: string
}

const ButtonRoot = React.forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			asChild,
			isLoading = false,
			loadingText,
			className,
			disabled,
			variant,
			mode,
			size,
			children,
			...props
		},
		forwardedRef
	) => {
		const Component = asChild ? Slot : "button"
		const { root, spinner } = buttonVariants({ variant, mode, size, isLoading })

		return (
			<Component
				ref={forwardedRef}
				className={root({ class: className })}
				disabled={disabled || isLoading}
				aria-busy={isLoading}
				aria-disabled={disabled || isLoading}
				{...props}
			>
				{isLoading ? (
					<span className="pointer-events-none flex shrink-0 items-center justify-center gap-2">
						<RiLoader2Fill className={spinner({ class: "size-4 shrink-0" })} aria-hidden="true" />
						<span className="sr-only">{loadingText || "Loading"}</span>
						{loadingText || children}
					</span>
				) : (
					children
				)}
			</Component>
		)
	}
)
ButtonRoot.displayName = "ButtonRoot"

function ButtonIcon<T extends React.ElementType = "span">({
	as,
	className,
	variant,
	mode,
	size,
	...rest
}: {
	as?: T
	className?: string
} & ButtonSharedProps &
	Omit<React.ComponentPropsWithoutRef<T>, "as" | "className">) {
	const Component = as || "span"
	const { icon } = buttonVariants({ variant, mode, size })

	return <Component className={icon({ class: className })} aria-hidden="true" {...rest} />
}
ButtonIcon.displayName = "ButtonIcon"

// Convenience exports for simpler usage
const Button = ButtonRoot
Button.displayName = "Button"

// ============================================
// Icon Button
// ============================================
interface IconButtonProps extends Omit<ButtonProps, "children"> {
	icon: React.ComponentType<{ className?: string }>
	"aria-label": string
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
	({ icon: Icon, className, variant, mode, size = "small", ...props }, forwardedRef) => {
		const { root } = buttonVariants({ variant, mode, size })

		return (
			<button
				ref={forwardedRef}
				type="button"
				className={cx(
					root({ class: className }),
					size === "xsmall" && "size-8",
					size === "small" && "size-9 p-0",
					size === "medium" && "size-10 p-0",
					size === "large" && "size-11 p-0"
				)}
				{...props}
			>
				<Icon className="size-5" />
			</button>
		)
	}
)
IconButton.displayName = "IconButton"

// ============================================
// Button Group
// ============================================
interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
	orientation?: "horizontal" | "vertical"
}

function ButtonGroup({
	children,
	orientation = "horizontal",
	className,
	...props
}: ButtonGroupProps) {
	return (
		<div
			role="group"
			className={cx(
				"inline-flex",
				orientation === "horizontal"
					? "[&>button:first-child]:rounded-r-none [&>button:last-child]:rounded-l-none [&>button:not(:first-child):not(:last-child)]:rounded-none [&>button:not(:first-child)]:-ml-px"
					: "flex-col [&>button:first-child]:rounded-b-none [&>button:last-child]:rounded-t-none [&>button:not(:first-child):not(:last-child)]:rounded-none [&>button:not(:first-child)]:-mt-px",
				className
			)}
			{...props}
		>
			{children}
		</div>
	)
}
ButtonGroup.displayName = "ButtonGroup"

export { Button, ButtonGroup, ButtonIcon, ButtonRoot, buttonVariants, IconButton, type ButtonProps }
