// Tremor Enhanced Dialog [v1.0.0]
// Improvements: backdrop blur, variants, icon header, auto close button

"use client"

import * as DialogPrimitives from "@radix-ui/react-dialog"
import { RiCloseLine } from "@remixicon/react"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusRing } from "@/lib/utils"

const dialogVariants = tv({
	slots: {
		overlay: [
			// base
			"fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto",
			// background with blur
			"bg-black/60 backdrop-blur-sm",
			// animation
			"data-[state=open]:animate-in data-[state=closed]:animate-out",
			"data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
		],
		content: [
			// base
			"relative w-full bg-white shadow-xl dark:bg-gray-950",
			// border
			"border border-gray-200 dark:border-gray-800",
			// focus
			focusRing,
			// animation
			"data-[state=open]:animate-in data-[state=closed]:animate-out",
			"data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
		],
		closeButton: [
			// base
			"absolute flex size-9 items-center justify-center rounded-md outline-none transition",
			// colors
			"text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200",
			// hover
			"hover:bg-gray-100 dark:hover:bg-gray-800",
			// focus
			focusRing,
		],
	},
	variants: {
		variant: {
			default: {
				overlay: "p-4",
				content: [
					"max-w-lg rounded-lg",
					"data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
				],
				closeButton: "right-3 top-3",
			},
			large: {
				overlay: "p-4",
				content: [
					"max-w-2xl rounded-lg",
					"data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
				],
				closeButton: "right-4 top-4",
			},
			fullscreen: {
				overlay: "p-0",
				content: [
					"h-full max-h-full max-w-none rounded-none",
					"data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
				],
				closeButton: "right-6 top-6",
			},
		},
	},
	defaultVariants: {
		variant: "default",
	},
})

type DialogVariantProps = VariantProps<typeof dialogVariants>

// ============================================
// Dialog Root
// ============================================
const Dialog = (props: React.ComponentPropsWithoutRef<typeof DialogPrimitives.Root>) => {
	return <DialogPrimitives.Root {...props} />
}
Dialog.displayName = "Dialog"

// ============================================
// Dialog Trigger
// ============================================
const DialogTrigger = DialogPrimitives.Trigger
DialogTrigger.displayName = "DialogTrigger"

// ============================================
// Dialog Close
// ============================================
const DialogClose = DialogPrimitives.Close
DialogClose.displayName = "DialogClose"

// ============================================
// Dialog Portal
// ============================================
const DialogPortal = DialogPrimitives.Portal
DialogPortal.displayName = "DialogPortal"

// ============================================
// Dialog Overlay
// ============================================
const DialogOverlay = React.forwardRef<
	React.ElementRef<typeof DialogPrimitives.Overlay>,
	React.ComponentPropsWithoutRef<typeof DialogPrimitives.Overlay> & DialogVariantProps
>(({ className, variant, ...props }, forwardedRef) => {
	const { overlay } = dialogVariants({ variant })

	return (
		<DialogPrimitives.Overlay
			ref={forwardedRef}
			className={overlay({ class: className })}
			{...props}
		/>
	)
})
DialogOverlay.displayName = "DialogOverlay"

// ============================================
// Dialog Content
// ============================================
const DialogContent = React.forwardRef<
	React.ElementRef<typeof DialogPrimitives.Content>,
	React.ComponentPropsWithoutRef<typeof DialogPrimitives.Content> &
		DialogVariantProps & {
			overlayClassName?: string
			showClose?: boolean
		}
>(
	(
		{ className, overlayClassName, children, showClose = true, variant, ...props },
		forwardedRef
	) => {
		const { content, closeButton } = dialogVariants({ variant })

		return (
			<DialogPortal>
				<DialogOverlay className={overlayClassName} variant={variant}>
					<DialogPrimitives.Content
						ref={forwardedRef}
						className={content({ class: className })}
						aria-modal="true"
						role="dialog"
						{...props}
					>
						{children}
						{showClose && (
							<DialogClose className={closeButton()} aria-label="Close dialog">
								<RiCloseLine className="size-5" aria-hidden="true" />
							</DialogClose>
						)}
					</DialogPrimitives.Content>
				</DialogOverlay>
			</DialogPortal>
		)
	}
)
DialogContent.displayName = "DialogContent"

// ============================================
// Dialog Header (with optional icon)
// ============================================
interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
	icon?: React.ComponentType<{ className?: string }>
	title?: string
	description?: string
}

function DialogHeader({
	className,
	children,
	icon: Icon,
	title,
	description,
	...rest
}: DialogHeaderProps) {
	return (
		<div
			className={cx(
				"relative flex items-start gap-3 border-b border-gray-200 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4 dark:border-gray-800",
				className
			)}
			{...rest}
		>
			{children || (
				<>
					{Icon && (
						<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gray-100 ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
							<Icon className="size-5 text-gray-600 dark:text-gray-400" />
						</div>
					)}
					{(title || description) && (
						<div className="flex-1 space-y-1 pr-8">
							{title && <DialogTitle>{title}</DialogTitle>}
							{description && <DialogDescription>{description}</DialogDescription>}
						</div>
					)}
				</>
			)}
		</div>
	)
}
DialogHeader.displayName = "DialogHeader"

// ============================================
// Dialog Title
// ============================================
const DialogTitle = React.forwardRef<
	React.ElementRef<typeof DialogPrimitives.Title>,
	React.ComponentPropsWithoutRef<typeof DialogPrimitives.Title>
>(({ className, ...props }, forwardedRef) => (
	<DialogPrimitives.Title
		ref={forwardedRef}
		className={cx("text-base font-semibold text-gray-900 dark:text-gray-50", className)}
		{...props}
	/>
))
DialogTitle.displayName = "DialogTitle"

// ============================================
// Dialog Description
// ============================================
const DialogDescription = React.forwardRef<
	React.ElementRef<typeof DialogPrimitives.Description>,
	React.ComponentPropsWithoutRef<typeof DialogPrimitives.Description>
>(({ className, ...props }, forwardedRef) => (
	<DialogPrimitives.Description
		ref={forwardedRef}
		className={cx("text-sm text-gray-500 dark:text-gray-400", className)}
		{...props}
	/>
))
DialogDescription.displayName = "DialogDescription"

// ============================================
// Dialog Body
// ============================================
function DialogBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
	return <div className={cx("flex-1 overflow-y-auto p-4 sm:p-6", className)} {...props} />
}
DialogBody.displayName = "DialogBody"

// ============================================
// Dialog Footer
// ============================================
function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={cx(
				"flex flex-col-reverse gap-2 border-t border-gray-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-end sm:gap-3 sm:px-6 sm:py-4 dark:border-gray-800",
				className
			)}
			{...props}
		/>
	)
}
DialogFooter.displayName = "DialogFooter"

// ============================================
// Dialog Full Content (legacy support)
// ============================================
const DialogContentFull = React.forwardRef<
	React.ElementRef<typeof DialogPrimitives.Content>,
	React.ComponentPropsWithoutRef<typeof DialogPrimitives.Content> & {
		overlayClassName?: string
		showClose?: boolean
	}
>((props, forwardedRef) => <DialogContent ref={forwardedRef} variant="fullscreen" {...props} />)
DialogContentFull.displayName = "DialogContentFull"

export {
	Dialog,
	DialogBody,
	DialogClose,
	DialogContent,
	DialogContentFull,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogOverlay,
	DialogPortal,
	DialogTitle,
	DialogTrigger,
	dialogVariants,
}
