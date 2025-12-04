// Tremor Textarea [v0.1.0]
// Improvements: aria-invalid support, aria-describedby, JSDoc documentation

import React from "react"

import { cx, focusInput, hasErrorInput } from "@/lib/utils"

/**
 * Props for the Textarea component
 */
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
	/** Whether the textarea has an error state */
	hasError?: boolean
	/** ID of the error message element for aria-describedby */
	errorId?: string
}

/**
 * Textarea - A multi-line text input component with error state support
 *
 * @example
 * // Basic usage
 * <Textarea placeholder="Enter your message" />
 *
 * @example
 * // With error state and accessibility
 * <Textarea
 *   hasError={!!error}
 *   errorId="message-error"
 *   placeholder="Enter message"
 * />
 * {error && <span id="message-error">{error}</span>}
 */
const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
	({ className, hasError, errorId, ...props }: TextareaProps, forwardedRef) => {
		return (
			<textarea
				ref={forwardedRef}
				aria-invalid={hasError || undefined}
				aria-describedby={errorId}
				className={cx(
					// base
					"flex min-h-[4rem] w-full rounded-md border px-3 py-1.5 shadow-xs outline-none transition-colors sm:text-sm",
					// text color
					"text-gray-900 dark:text-gray-50",
					// border color
					"border-gray-300 dark:border-gray-800",
					// background color
					"bg-white dark:bg-gray-950",
					// placeholder color
					"placeholder-gray-400 dark:placeholder-gray-500",
					// disabled
					"disabled:border-gray-300 disabled:bg-gray-100 disabled:text-gray-300",
					"disabled:dark:border-gray-700 disabled:dark:bg-gray-800 disabled:dark:text-gray-500",
					// focus
					focusInput,
					// error
					hasError ? hasErrorInput : "",
					// aria-invalid styling for accessibility
					"aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-200",
					"aria-[invalid=true]:dark:border-red-500 aria-[invalid=true]:dark:ring-red-400/20",
					className
				)}
				tremor-id="tremor-raw"
				{...props}
			/>
		)
	}
)

Textarea.displayName = "Textarea"

export { Textarea, type TextareaProps }
