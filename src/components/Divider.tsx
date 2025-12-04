// Tremor Divider [v0.1.0]
// Improvements: role=separator, aria-orientation, JSDoc, type exports

import React from "react"

import { cx } from "@/lib/utils"

/**
 * Props for the Divider component
 */
interface DividerProps extends React.ComponentPropsWithoutRef<"div"> {
	/** Orientation of the divider for accessibility */
	orientation?: "horizontal" | "vertical"
}

/**
 * Divider - A visual separator with optional text content
 *
 * @example
 * // Simple horizontal divider
 * <Divider />
 *
 * @example
 * // Divider with text
 * <Divider>or continue with</Divider>
 */
const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
	({ className, children, orientation = "horizontal", ...props }, forwardedRef) => (
		<div
			ref={forwardedRef}
			role="separator"
			aria-orientation={orientation}
			className={cx(
				// base
				"mx-auto my-6 flex w-full items-center justify-between gap-3 text-sm",
				// text color
				"text-gray-500 dark:text-gray-500",
				className
			)}
			tremor-id="tremor-raw"
			{...props}
		>
			{children ? (
				<>
					<div
						className={cx(
							// base
							"h-[1px] w-full",
							// background color
							"bg-gray-200 dark:bg-gray-800"
						)}
					/>
					<div className="whitespace-nowrap text-inherit">{children}</div>
					<div
						className={cx(
							// base
							"h-[1px] w-full",
							// background color
							"bg-gray-200 dark:bg-gray-800"
						)}
					/>
				</>
			) : (
				<div
					className={cx(
						// base
						"h-[1px] w-full",
						// background color
						"bg-gray-200 dark:bg-gray-800"
					)}
				/>
			)}
		</div>
	)
)

Divider.displayName = "Divider"

export { Divider, type DividerProps }
