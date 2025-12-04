// Tremor Enhanced Textarea [v1.0.0]
// Improvements: auto-resize, character counter, sizes, compound pattern

"use client"

import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusInput, hasErrorInput } from "@/lib/utils"

const textareaVariants = tv({
	slots: {
		root: [
			"group/textarea relative flex w-full flex-col rounded-md bg-white shadow-sm",
			"border border-gray-300 dark:border-gray-800",
			"dark:bg-gray-950",
			"transition duration-200 ease-out",
			// hover
			"hover:border-gray-400 dark:hover:border-gray-700",
			// focus-within
			"has-[textarea:focus]:border-blue-500 has-[textarea:focus]:ring-2 has-[textarea:focus]:ring-blue-500/20",
			"dark:has-[textarea:focus]:border-blue-500",
			// disabled
			"has-[textarea:disabled]:border-gray-200 has-[textarea:disabled]:bg-gray-100",
			"dark:has-[textarea:disabled]:border-gray-800 dark:has-[textarea:disabled]:bg-gray-900",
		],
		textarea: [
			// base - reset all browser styles, container handles border/ring
			"w-full resize-none bg-transparent text-sm text-gray-900",
			"border-0 outline-none ring-0 shadow-none",
			"focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none",
			"dark:text-gray-50",
			"placeholder:text-gray-400 dark:placeholder:text-gray-500",
			"disabled:text-gray-400 disabled:placeholder:text-gray-300",
			"dark:disabled:text-gray-600",
		],
		footer:
			"flex items-center justify-end gap-2 border-t border-gray-100 px-3 py-2 dark:border-gray-800",
		counter: "text-xs text-gray-400 dark:text-gray-500",
		resizeHandle: "pointer-events-none size-3 text-gray-400 dark:text-gray-600",
	},
	variants: {
		size: {
			small: {
				textarea: "min-h-[60px] px-2.5 py-2 text-sm",
			},
			medium: {
				textarea: "min-h-[80px] px-3 py-2.5 text-sm",
			},
			large: {
				textarea: "min-h-[120px] px-3.5 py-3 text-base",
			},
		},
		hasError: {
			true: {
				root: [
					"border-red-500 dark:border-red-500",
					"has-[textarea:focus]:border-red-500 has-[textarea:focus]:ring-red-500/20",
				],
				counter: "text-red-500 dark:text-red-400",
			},
		},
		simple: {
			true: {
				root: "border-0 shadow-none",
			},
		},
	},
	defaultVariants: {
		size: "medium",
	},
})

type TextareaVariantProps = VariantProps<typeof textareaVariants>

// ============================================
// Simple Textarea
// ============================================
interface TextareaProps
	extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
		TextareaVariantProps {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
	({ className, hasError, size, ...props }, forwardedRef) => {
		return (
			<textarea
				ref={forwardedRef}
				className={cx(
					"flex w-full resize-y rounded-md border px-3 py-2 text-sm shadow-sm outline-none transition-colors",
					"text-gray-900 dark:text-gray-50",
					"border-gray-300 dark:border-gray-800",
					"bg-white dark:bg-gray-950",
					"placeholder-gray-400 dark:placeholder-gray-500",
					"disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400",
					"dark:disabled:border-gray-700 dark:disabled:bg-gray-800",
					focusInput,
					hasError && hasErrorInput,
					size === "small" && "min-h-[60px]",
					size === "medium" && "min-h-[80px]",
					size === "large" && "min-h-[120px] text-base",
					className
				)}
				{...props}
			/>
		)
	}
)
Textarea.displayName = "Textarea"

// ============================================
// Auto-resize Textarea
// ============================================
interface AutoResizeTextareaProps extends TextareaProps {
	minRows?: number
	maxRows?: number
}

const AutoResizeTextarea = React.forwardRef<HTMLTextAreaElement, AutoResizeTextareaProps>(
	(
		{ className, hasError, size, minRows = 2, maxRows = 10, onChange, value, ...rest },
		forwardedRef
	) => {
		const textareaRef = React.useRef<HTMLTextAreaElement | null>(null)
		const [height, setHeight] = React.useState<string>("auto")
		const [lineHeight, setLineHeight] = React.useState(24) // Default fallback

		// Calculate actual line height from computed styles
		React.useEffect(() => {
			const textarea = textareaRef.current
			if (textarea) {
				const computedStyle = window.getComputedStyle(textarea)
				const computedLineHeight = parseFloat(computedStyle.lineHeight)
				// If lineHeight is "normal", estimate based on font size
				if (!isNaN(computedLineHeight)) {
					setLineHeight(computedLineHeight)
				} else {
					const fontSize = parseFloat(computedStyle.fontSize)
					setLineHeight(fontSize * 1.5) // Approximate normal line height
				}
			}
		}, [])

		const minHeight = minRows * lineHeight
		const maxHeight = maxRows * lineHeight

		const adjustHeight = React.useCallback(() => {
			const textarea = textareaRef.current
			if (!textarea) return

			textarea.style.height = "auto"
			const scrollHeight = textarea.scrollHeight
			const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight)
			setHeight(`${newHeight}px`)
		}, [minHeight, maxHeight])

		React.useEffect(() => {
			adjustHeight()
		}, [value, adjustHeight])

		const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
			onChange?.(e)
			adjustHeight()
		}

		return (
			<textarea
				ref={(node) => {
					textareaRef.current = node
					if (typeof forwardedRef === "function") {
						forwardedRef(node)
					} else if (forwardedRef) {
						forwardedRef.current = node
					}
				}}
				className={cx(
					"flex w-full resize-none rounded-md border px-3 py-2 text-sm shadow-sm outline-none transition-colors",
					"text-gray-900 dark:text-gray-50",
					"border-gray-300 dark:border-gray-800",
					"bg-white dark:bg-gray-950",
					"placeholder-gray-400 dark:placeholder-gray-500",
					"disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-400",
					"dark:disabled:border-gray-700 dark:disabled:bg-gray-800",
					focusInput,
					hasError && hasErrorInput,
					className
				)}
				style={{ height, minHeight, maxHeight, overflow: "auto" }}
				onChange={handleChange}
				value={value}
				aria-invalid={hasError || undefined}
				{...rest}
			/>
		)
	}
)
AutoResizeTextarea.displayName = "AutoResizeTextarea"

// ============================================
// Textarea with Character Counter
// ============================================
interface TextareaWithCounterProps extends TextareaProps {
	maxLength: number
	showCounter?: boolean
}

const TextareaWithCounter = React.forwardRef<HTMLTextAreaElement, TextareaWithCounterProps>(
	(
		{ className, hasError, size, maxLength, showCounter = true, value, onChange, ...rest },
		forwardedRef
	) => {
		const [internalValue, setInternalValue] = React.useState(value?.toString() || "")
		const currentLength = (value?.toString() || internalValue).length
		const isOverLimit = currentLength > maxLength

		const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
			setInternalValue(e.target.value)
			onChange?.(e)
		}

		const { root, textarea, footer, counter } = textareaVariants({
			size,
			hasError: hasError || isOverLimit,
		})

		return (
			<div className={root({ class: className })}>
				<textarea
					ref={forwardedRef}
					className={textarea()}
					value={value ?? internalValue}
					onChange={handleChange}
					maxLength={maxLength}
					aria-invalid={hasError || isOverLimit || undefined}
					{...rest}
				/>
				{showCounter && (
					<div className={footer()}>
						<span className={counter()}>
							{currentLength}/{maxLength}
						</span>
					</div>
				)}
			</div>
		)
	}
)
TextareaWithCounter.displayName = "TextareaWithCounter"

// ============================================
// Rich Textarea (with resize handle and footer)
// ============================================
interface RichTextareaProps extends TextareaProps {
	maxLength?: number
	showCounter?: boolean
	footer?: React.ReactNode
}

const RichTextarea = React.forwardRef<HTMLTextAreaElement, RichTextareaProps>(
	(
		{
			className,
			hasError,
			size,
			maxLength,
			showCounter = true,
			footer: customFooter,
			value,
			onChange,
			...rest
		},
		forwardedRef
	) => {
		const [internalValue, setInternalValue] = React.useState(value?.toString() || "")
		const currentLength = (value?.toString() || internalValue).length
		const isOverLimit = maxLength ? currentLength > maxLength : false

		const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
			setInternalValue(e.target.value)
			onChange?.(e)
		}

		const { root, textarea, footer, counter, resizeHandle } = textareaVariants({
			size,
			hasError: hasError || isOverLimit,
		})

		return (
			<div className={root({ class: className })}>
				<div className="grid">
					<div className="relative z-10 flex flex-col [grid-area:1/1]">
						<textarea
							ref={forwardedRef}
							className={cx(textarea(), "pointer-events-auto h-full resize-none")}
							value={value ?? internalValue}
							onChange={handleChange}
							aria-invalid={hasError || isOverLimit || undefined}
							{...rest}
						/>
						<div className={footer()}>
							{customFooter}
							{showCounter && maxLength && (
								<span className={counter()}>
									{currentLength}/{maxLength}
								</span>
							)}
							<ResizeHandle className={resizeHandle()} />
						</div>
					</div>
					{/* Invisible resizable div - handles the actual resize, no visual gripper */}
					<div
						className="pointer-events-auto min-h-full resize-y overflow-hidden [grid-area:1/1]"
						style={{
							opacity: 0,
							// Hide the native resize gripper completely
							WebkitAppearance: "none",
						}}
					/>
				</div>
			</div>
		)
	}
)
RichTextarea.displayName = "RichTextarea"

// ============================================
// Resize Handle
// ============================================
function ResizeHandle({ className }: { className?: string }) {
	return (
		<div className={cx("pointer-events-none cursor-s-resize", className)}>
			<svg
				width="12"
				height="12"
				viewBox="0 0 12 12"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path d="M9 2L2 9M10 6L6 10" stroke="currentColor" strokeLinecap="round" />
			</svg>
		</div>
	)
}

export {
	AutoResizeTextarea,
	RichTextarea,
	Textarea,
	TextareaWithCounter,
	textareaVariants,
	type TextareaProps,
}
