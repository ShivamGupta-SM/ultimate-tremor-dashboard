// Tremor Enhanced Tooltip [v1.0.0]
// Improvements: sizes, variants (dark/light), compound pattern, better animations

"use client"

import * as TooltipPrimitives from "@radix-ui/react-tooltip"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx } from "@/lib/utils"

const tooltipVariants = tv({
	slots: {
		content: [
			"z-50 select-none shadow-lg",
			"animate-in fade-in-0 zoom-in-95",
			"data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
			"data-[side=bottom]:slide-in-from-top-2",
			"data-[side=left]:slide-in-from-right-2",
			"data-[side=right]:slide-in-from-left-2",
			"data-[side=top]:slide-in-from-bottom-2",
		],
		arrow: "-translate-y-px border [clip-path:polygon(0_100%,50%_0,100%_100%)]",
	},
	variants: {
		size: {
			small: {
				content: "rounded px-2 py-1 text-xs",
				arrow: "size-2",
			},
			medium: {
				content: "rounded-md px-3 py-1.5 text-sm",
				arrow: "size-2.5",
			},
			large: {
				content: "rounded-lg px-4 py-2 text-sm",
				arrow: "size-3",
			},
		},
		variant: {
			dark: {
				content: "bg-gray-900 text-gray-50 dark:bg-gray-50 dark:text-gray-900",
				arrow: "border-gray-900 bg-gray-900 dark:border-gray-50 dark:bg-gray-50",
			},
			light: {
				content: [
					"bg-white text-gray-900 ring-1 ring-gray-200",
					"dark:bg-gray-950 dark:text-gray-50 dark:ring-gray-800",
				],
				arrow: ["border-gray-200 bg-white", "dark:border-gray-800 dark:bg-gray-950"],
			},
		},
	},
	defaultVariants: {
		size: "medium",
		variant: "dark",
	},
})

type TooltipVariantProps = VariantProps<typeof tooltipVariants>

// ============================================
// Tooltip Context
// ============================================
type TooltipContextType = TooltipVariantProps & {
	showArrow?: boolean
}

const TooltipContext = React.createContext<TooltipContextType>({
	size: "medium",
	variant: "dark",
	showArrow: true,
})

const useTooltipContext = () => React.useContext(TooltipContext)

// ============================================
// Tooltip Provider
// ============================================
const TooltipProvider = TooltipPrimitives.Provider

// ============================================
// Tooltip Root
// ============================================
interface TooltipRootProps extends TooltipPrimitives.TooltipProps, TooltipVariantProps {
	showArrow?: boolean
}

function TooltipRoot({
	size = "medium",
	variant = "dark",
	showArrow = true,
	children,
	...props
}: TooltipRootProps) {
	return (
		<TooltipContext.Provider value={{ size, variant, showArrow }}>
			<TooltipPrimitives.Root {...props}>{children}</TooltipPrimitives.Root>
		</TooltipContext.Provider>
	)
}
TooltipRoot.displayName = "TooltipRoot"

// ============================================
// Tooltip Trigger
// ============================================
const TooltipTrigger = React.forwardRef<
	React.ElementRef<typeof TooltipPrimitives.Trigger>,
	React.ComponentPropsWithoutRef<typeof TooltipPrimitives.Trigger>
>((props, forwardedRef) => {
	return <TooltipPrimitives.Trigger ref={forwardedRef} {...props} />
})
TooltipTrigger.displayName = "TooltipTrigger"

// ============================================
// Tooltip Content
// ============================================
interface TooltipContentProps
	extends Omit<React.ComponentPropsWithoutRef<typeof TooltipPrimitives.Content>, "asChild">,
		TooltipVariantProps {}

const TooltipContent = React.forwardRef<
	React.ElementRef<typeof TooltipPrimitives.Content>,
	TooltipContentProps
>(
	(
		{ className, size: sizeProp, variant: variantProp, sideOffset = 6, children, ...props },
		forwardedRef
	) => {
		const context = useTooltipContext()
		const size = sizeProp || context.size
		const variant = variantProp || context.variant
		const showArrow = context.showArrow

		const { content, arrow } = tooltipVariants({ size, variant })

		return (
			<TooltipPrimitives.Portal>
				<TooltipPrimitives.Content
					ref={forwardedRef}
					sideOffset={sideOffset}
					className={content({ class: className })}
					{...props}
				>
					{children}
					{showArrow && (
						<TooltipPrimitives.Arrow asChild>
							<div className={arrow()} />
						</TooltipPrimitives.Arrow>
					)}
				</TooltipPrimitives.Content>
			</TooltipPrimitives.Portal>
		)
	}
)
TooltipContent.displayName = "TooltipContent"

// ============================================
// Simple Tooltip (all-in-one)
// ============================================
interface TooltipProps
	extends Omit<TooltipPrimitives.TooltipContentProps, "content">,
		Pick<TooltipPrimitives.TooltipProps, "open" | "defaultOpen" | "onOpenChange" | "delayDuration">,
		TooltipVariantProps {
	content: React.ReactNode
	showArrow?: boolean
	triggerAsChild?: boolean
}

const Tooltip = React.forwardRef<React.ElementRef<typeof TooltipPrimitives.Content>, TooltipProps>(
	(
		{
			children,
			className,
			content,
			delayDuration = 200,
			defaultOpen,
			open,
			onOpenChange,
			showArrow = true,
			side = "top",
			sideOffset = 6,
			size = "medium",
			variant = "dark",
			triggerAsChild = true,
			...props
		},
		forwardedRef
	) => {
		const { content: contentClass, arrow } = tooltipVariants({ size, variant })

		return (
			<TooltipPrimitives.Provider delayDuration={delayDuration}>
				<TooltipPrimitives.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
					<TooltipPrimitives.Trigger asChild={triggerAsChild}>{children}</TooltipPrimitives.Trigger>
					<TooltipPrimitives.Portal>
						<TooltipPrimitives.Content
							ref={forwardedRef}
							side={side}
							sideOffset={sideOffset}
							className={contentClass({ class: className })}
							{...props}
						>
							{content}
							{showArrow && (
								<TooltipPrimitives.Arrow asChild>
									<div className={arrow()} />
								</TooltipPrimitives.Arrow>
							)}
						</TooltipPrimitives.Content>
					</TooltipPrimitives.Portal>
				</TooltipPrimitives.Root>
			</TooltipPrimitives.Provider>
		)
	}
)
Tooltip.displayName = "Tooltip"

// ============================================
// Info Tooltip (with icon)
// ============================================
interface InfoTooltipProps extends Omit<TooltipProps, "children"> {
	iconClassName?: string
}

function InfoTooltip({ content, iconClassName, ...props }: InfoTooltipProps) {
	return (
		<Tooltip content={content} {...props}>
			<button
				type="button"
				className={cx(
					"inline-flex items-center justify-center rounded-full text-gray-400 hover:text-gray-500",
					"focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
					"dark:text-gray-500 dark:hover:text-gray-400",
					iconClassName
				)}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 20 20"
					fill="currentColor"
					className="size-4"
				>
					<path
						fillRule="evenodd"
						d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM8.94 6.94a.75.75 0 11-1.061-1.061 .75.75 0 011.06 1.06zM10 15a1 1 0 01-1-1v-4a1 1 0 112 0v4a1 1 0 01-1 1z"
						clipRule="evenodd"
					/>
				</svg>
				<span className="sr-only">More information</span>
			</button>
		</Tooltip>
	)
}
InfoTooltip.displayName = "InfoTooltip"

// ============================================
// Keyboard Shortcut Tooltip
// ============================================
interface ShortcutTooltipProps extends Omit<TooltipProps, "content"> {
	label: string
	shortcut: string | string[]
}

function ShortcutTooltip({ label, shortcut, children, ...props }: ShortcutTooltipProps) {
	const shortcuts = Array.isArray(shortcut) ? shortcut : [shortcut]

	return (
		<Tooltip
			content={
				<div className="flex items-center gap-2">
					<span>{label}</span>
					<div className="flex items-center gap-0.5">
						{shortcuts.map((key, index) => (
							<React.Fragment key={index}>
								<kbd
									className={cx(
										"inline-flex min-w-[1.25rem] items-center justify-center rounded px-1 py-0.5 text-[10px] font-medium",
										"bg-white/20 dark:bg-black/20"
									)}
								>
									{key}
								</kbd>
								{index < shortcuts.length - 1 && <span className="text-[10px] opacity-60">+</span>}
							</React.Fragment>
						))}
					</div>
				</div>
			}
			{...props}
		>
			{children}
		</Tooltip>
	)
}
ShortcutTooltip.displayName = "ShortcutTooltip"

// ============================================
// Rich Tooltip (with title and description)
// ============================================
interface RichTooltipProps extends Omit<TooltipProps, "content"> {
	title: string
	description?: string
}

function RichTooltip({ title, description, children, size = "large", ...props }: RichTooltipProps) {
	return (
		<Tooltip
			content={
				<div className="flex flex-col gap-1">
					<span className="font-medium">{title}</span>
					{description && <span className="opacity-80">{description}</span>}
				</div>
			}
			size={size}
			{...props}
		>
			{children}
		</Tooltip>
	)
}
RichTooltip.displayName = "RichTooltip"

export {
	InfoTooltip,
	RichTooltip,
	ShortcutTooltip,
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipRoot,
	TooltipTrigger,
	tooltipVariants,
	type TooltipProps,
}
