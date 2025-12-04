// Tremor Toast [v0.1.0]
// Improvements: aria-live regions, role attributes, JSDoc documentation

import * as ToastPrimitives from "@radix-ui/react-toast"
import {
	RiCheckboxCircleFill,
	RiCloseCircleFill,
	RiErrorWarningFill,
	RiInformationFill,
	RiLoader2Fill,
} from "@remixicon/react"
import React from "react"

import { cx } from "@/lib/utils"

const ToastProvider = ToastPrimitives.Provider
ToastProvider.displayName = "ToastProvider"

const ToastViewport = React.forwardRef<
	React.ElementRef<typeof ToastPrimitives.Viewport>,
	React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, forwardedRef) => (
	<ToastPrimitives.Viewport
		ref={forwardedRef}
		className={cx(
			"fixed right-0 top-0 z-[9999] m-0 flex w-full max-w-[100vw] list-none flex-col gap-2 p-[var(--viewport-padding)] [--viewport-padding:_15px] sm:max-w-md sm:gap-4",
			className
		)}
		{...props}
	/>
))

ToastViewport.displayName = "ToastViewport"

/**
 * Props for toast action buttons
 */
interface ActionProps {
	/** Text label displayed on the action button */
	label: string
	/** Accessible alternative text for the action */
	altText: string
	/** Callback when the action button is clicked */
	onClick: () => void | Promise<void>
}

/**
 * Props for the Toast component
 */
interface ToastProps extends React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> {
	/** The variant determines the icon and styling */
	variant?: "info" | "success" | "warning" | "error" | "loading"
	/** Toast title text */
	title?: string
	/** Toast description text */
	description?: string
	/** Optional action button configuration */
	action?: ActionProps
	/** Whether to hide the close button */
	disableDismiss?: boolean
}

/**
 * Toast - A notification component with multiple variants
 *
 * @example
 * // Success toast
 * <Toast variant="success" title="Success!" description="Your changes have been saved." />
 *
 * @example
 * // Error toast with action
 * <Toast
 *   variant="error"
 *   title="Error"
 *   description="Something went wrong"
 *   action={{ label: "Retry", altText: "Retry the operation", onClick: handleRetry }}
 * />
 */
const Toast = React.forwardRef<React.ElementRef<typeof ToastPrimitives.Root>, ToastProps>(
	(
		{
			className,
			variant,
			title,
			description,
			action,
			disableDismiss = false,
			...props
		}: ToastProps,
		forwardedRef
	) => {
		let Icon: React.ReactNode
		// Use "assertive" for errors/warnings that need immediate attention, "polite" otherwise
		const ariaLive = variant === "error" || variant === "warning" ? "assertive" : "polite"
		// Use "alert" role for errors/warnings, "status" for informational toasts
		const role = variant === "error" || variant === "warning" ? "alert" : "status"

		switch (variant) {
			case "success":
				Icon = (
					<RiCheckboxCircleFill
						className="size-5 shrink-0 text-emerald-600 dark:text-emerald-500"
						aria-hidden="true"
					/>
				)
				break
			case "warning":
				Icon = (
					<RiErrorWarningFill
						className="size-5 shrink-0 text-amber-500 dark:text-amber-500"
						aria-hidden="true"
					/>
				)
				break
			case "error":
				Icon = (
					<RiCloseCircleFill
						className="size-5 shrink-0 text-red-600 dark:text-red-500"
						aria-hidden="true"
					/>
				)
				break
			case "loading":
				Icon = (
					<RiLoader2Fill
						className="size-5 shrink-0 animate-spin text-gray-600 dark:text-gray-500"
						aria-hidden="true"
					/>
				)
				break
			default:
				Icon = (
					<RiInformationFill
						className="size-5 shrink-0 text-blue-500 dark:text-blue-500"
						aria-hidden="true"
					/>
				)
				break
		}

		return (
			<ToastPrimitives.Root
				ref={forwardedRef}
				role={role}
				aria-live={ariaLive}
				aria-atomic="true"
				className={cx(
					// base
					"flex h-fit min-h-16 w-full overflow-hidden rounded-md border shadow-lg shadow-black/5",
					// background color
					"bg-white dark:bg-[#090E1A]",
					// border color
					"border-gray-200 dark:border-gray-800",
					// swipe
					"data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none",
					// transition
					"data-[state=open]:animate-slideLeftAndFade",
					"data-[state=closed]:animate-hide",
					className
				)}
				tremor-id="tremor-raw"
				{...props}
			>
				<div
					className={cx(
						// base
						"flex flex-1 items-start gap-3 p-4",
						// border
						disableDismiss! || action ? "border-r border-gray-200 dark:border-gray-800" : ""
					)}
				>
					{Icon}
					<div className="flex flex-col gap-1">
						{title && (
							<ToastPrimitives.Title className="text-sm font-semibold text-gray-900 dark:text-gray-50">
								{title}
							</ToastPrimitives.Title>
						)}
						{description && (
							<ToastPrimitives.Description className="text-sm text-gray-600 dark:text-gray-400">
								{description}
							</ToastPrimitives.Description>
						)}
					</div>
				</div>
				<div className="flex flex-col">
					{action && (
						<>
							<ToastPrimitives.Action
								altText={action.altText}
								className={cx(
									// base
									"flex flex-1 items-center justify-center px-6 text-sm font-semibold transition-colors",
									// hover
									"hover:bg-gray-50 hover:dark:bg-gray-900/30",
									// text color
									"text-gray-800 dark:text-gray-100",
									// active
									"active:bg-gray-100 active:dark:bg-gray-800",
									{
										"text-red-600 dark:text-red-500": variant === "error",
									}
								)}
								onClick={(event) => {
									event.preventDefault()
									action.onClick()
								}}
								type="button"
							>
								{action.label}
							</ToastPrimitives.Action>
							<div className="h-px w-full bg-gray-200 dark:bg-gray-800" />
						</>
					)}
					{!disableDismiss && (
						<ToastPrimitives.Close
							className={cx(
								// base
								"flex flex-1 items-center justify-center px-6 text-sm transition-colors",
								// text color
								"text-gray-600 dark:text-gray-400",
								// hover
								"hover:bg-gray-50 hover:dark:bg-gray-900/30",
								// active
								"active:bg-gray-100",
								action ? "h-1/2" : "h-full"
							)}
							aria-label="Close"
						>
							Close
						</ToastPrimitives.Close>
					)}
				</div>
			</ToastPrimitives.Root>
		)
	}
)
Toast.displayName = "Toast"

type ToastActionElement = ActionProps

export { Toast, ToastProvider, ToastViewport, type ToastActionElement, type ToastProps }
