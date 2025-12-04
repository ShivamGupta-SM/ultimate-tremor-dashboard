// Tremor Enhanced Input [v1.0.0]
// Improvements: compound pattern, sizes, affix support, specialized inputs

import { Slot } from "@radix-ui/react-slot"
import { RiAddLine, RiEyeLine, RiEyeOffLine, RiSearchLine, RiSubtractLine } from "@remixicon/react"
import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusInput, hasErrorInput } from "@/lib/utils"

const inputVariants = tv({
	slots: {
		root: [
			// base
			"group relative flex w-full overflow-hidden bg-white",
			"transition duration-200 ease-out",
			// border
			"rounded-md border border-gray-300 dark:border-gray-800",
			// background
			"dark:bg-gray-950",
			// hover
			"hover:border-gray-400 dark:hover:border-gray-700",
			// focus-within
			"has-[input:focus]:border-blue-500 has-[input:focus]:ring-2 has-[input:focus]:ring-blue-500/20",
			"dark:has-[input:focus]:border-blue-500 dark:has-[input:focus]:ring-blue-500/20",
			// disabled
			"has-[input:disabled]:border-gray-200 has-[input:disabled]:bg-gray-100",
			"dark:has-[input:disabled]:border-gray-800 dark:has-[input:disabled]:bg-gray-900",
		],
		wrapper: [
			// base
			"group/input-wrapper flex w-full cursor-text items-center bg-transparent",
			"transition duration-200 ease-out",
			// disabled
			"has-[input:disabled]:pointer-events-none",
		],
		input: [
			// base - reset all browser styles, container handles border/ring
			"w-full bg-transparent text-sm text-gray-900",
			"border-0 outline-none ring-0 shadow-none",
			"focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none",
			"transition duration-200 ease-out",
			// dark
			"dark:text-gray-50",
			// placeholder
			"placeholder:text-gray-400 dark:placeholder:text-gray-500",
			// disabled
			"disabled:text-gray-400 disabled:placeholder:text-gray-300",
			"dark:disabled:text-gray-600 dark:disabled:placeholder:text-gray-600",
		],
		icon: [
			// base
			"flex size-5 shrink-0 select-none items-center justify-center",
			"transition duration-200 ease-out",
			// text color
			"text-gray-400 dark:text-gray-500",
			// group hover
			"group-hover/input-wrapper:text-gray-500 dark:group-hover/input-wrapper:text-gray-400",
			// disabled
			"group-has-[input:disabled]/input-wrapper:text-gray-300",
			"dark:group-has-[input:disabled]/input-wrapper:text-gray-600",
		],
		affix: [
			// base
			"shrink-0 bg-gray-50 text-sm text-gray-500",
			"flex items-center justify-center truncate",
			"transition duration-200 ease-out",
			// border for visual separation
			"border-gray-200 dark:border-gray-800",
			"first:border-r last:border-l",
			// dark
			"dark:bg-gray-900 dark:text-gray-400",
			// disabled
			"group-has-[input:disabled]:text-gray-400",
			"dark:group-has-[input:disabled]:text-gray-600",
		],
	},
	variants: {
		size: {
			large: {
				root: "rounded-lg",
				wrapper: "gap-2.5 px-3.5",
				input: "h-11 text-base",
				affix: "px-3.5",
			},
			medium: {
				wrapper: "gap-2 px-3",
				input: "h-10",
				affix: "px-3",
			},
			small: {
				wrapper: "gap-2 px-2.5",
				input: "h-9",
				affix: "px-2.5",
			},
			xsmall: {
				wrapper: "gap-1.5 px-2",
				input: "h-8 text-xs",
				affix: "px-2",
			},
		},
		hasError: {
			true: {
				root: [
					"border-red-500 dark:border-red-500",
					"has-[input:focus]:border-red-500 has-[input:focus]:ring-red-500/20",
					"dark:has-[input:focus]:border-red-500 dark:has-[input:focus]:ring-red-500/20",
				],
			},
		},
	},
	defaultVariants: {
		size: "medium",
	},
})

type InputSharedProps = VariantProps<typeof inputVariants>

// ============================================
// Input Root (container)
// ============================================
function InputRoot({
	className,
	children,
	size,
	hasError,
	asChild,
	...rest
}: React.HTMLAttributes<HTMLDivElement> &
	InputSharedProps & {
		asChild?: boolean
	}) {
	const Component = asChild ? Slot : "div"
	const { root } = inputVariants({ size, hasError })

	return (
		<Component className={root({ class: className })} {...rest}>
			{children}
		</Component>
	)
}
InputRoot.displayName = "InputRoot"

// ============================================
// Input Wrapper (label wrapper for input + icons)
// ============================================
function InputWrapper({
	className,
	children,
	size,
	hasError,
	asChild,
	...rest
}: React.HTMLAttributes<HTMLLabelElement> &
	InputSharedProps & {
		asChild?: boolean
	}) {
	const Component = asChild ? Slot : "label"
	const { wrapper } = inputVariants({ size, hasError })

	return (
		<Component className={wrapper({ class: className })} {...rest}>
			{children}
		</Component>
	)
}
InputWrapper.displayName = "InputWrapper"

// ============================================
// Input Element
// ============================================
const InputEl = React.forwardRef<
	HTMLInputElement,
	React.InputHTMLAttributes<HTMLInputElement> &
		InputSharedProps & {
			asChild?: boolean
		}
>(({ className, type = "text", size, hasError, asChild, ...rest }, forwardedRef) => {
	const Component = asChild ? Slot : "input"
	const { input } = inputVariants({ size, hasError })

	return (
		<Component type={type} className={input({ class: className })} ref={forwardedRef} {...rest} />
	)
})
InputEl.displayName = "InputEl"

// ============================================
// Input Icon
// ============================================
function InputIcon<T extends React.ElementType = "div">({
	as,
	className,
	size,
	hasError,
	...rest
}: {
	as?: T
	className?: string
} & InputSharedProps &
	Omit<React.ComponentPropsWithoutRef<T>, "as" | "className">) {
	const Component = as || "div"
	const { icon } = inputVariants({ size, hasError })

	return <Component className={icon({ class: className })} {...rest} />
}
InputIcon.displayName = "InputIcon"

// ============================================
// Input Affix (prefix/suffix outside input area)
// ============================================
function InputAffix({
	className,
	children,
	size,
	hasError,
	...rest
}: React.HTMLAttributes<HTMLDivElement> & InputSharedProps) {
	const { affix } = inputVariants({ size, hasError })

	return (
		<div className={affix({ class: className })} {...rest}>
			{children}
		</div>
	)
}
InputAffix.displayName = "InputAffix"

// ============================================
// Simple Input (single component for basic usage)
// ============================================
interface SimpleInputProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
		InputSharedProps {
	inputClassName?: string
}

const Input = React.forwardRef<HTMLInputElement, SimpleInputProps>(
	({ className, inputClassName, hasError, size, type, ...props }, forwardedRef) => {
		const [typeState, setTypeState] = React.useState(type)
		const isPassword = type === "password"
		const isSearch = type === "search"

		const { root, wrapper, input, icon } = inputVariants({ size, hasError })

		const inputId = React.useId()

		// Use div wrapper when we have buttons (password), label otherwise
		if (isPassword) {
			return (
				<div className={root({ class: className })}>
					<div className={wrapper()}>
						<input
							id={inputId}
							ref={forwardedRef}
							type={typeState}
							className={input({ class: inputClassName })}
							{...props}
						/>
						<button
							type="button"
							className={cx(
								icon(),
								"cursor-pointer rounded-sm outline-none",
								"hover:text-gray-600 dark:hover:text-gray-300",
								"focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
							)}
							onClick={() => setTypeState(typeState === "password" ? "text" : "password")}
							aria-label={typeState === "password" ? "Show password" : "Hide password"}
						>
							{typeState === "password" ? (
								<RiEyeLine className="size-5" aria-hidden="true" />
							) : (
								<RiEyeOffLine className="size-5" aria-hidden="true" />
							)}
						</button>
					</div>
				</div>
			)
		}

		return (
			<div className={root({ class: className })}>
				<label className={wrapper()}>
					{isSearch && (
						<div className={icon()}>
							<RiSearchLine className="size-[1.125rem] shrink-0" aria-hidden="true" />
						</div>
					)}
					<input
						ref={forwardedRef}
						type={type}
						className={input({ class: inputClassName })}
						{...props}
					/>
				</label>
			</div>
		)
	}
)
Input.displayName = "Input"

// ============================================
// Password Input
// ============================================
type PasswordInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> &
	InputSharedProps & {
		showToggle?: boolean
	}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
	({ className, size, hasError, showToggle = true, ...rest }, forwardedRef) => {
		const [showPassword, setShowPassword] = React.useState(false)
		const { root, wrapper, input, icon } = inputVariants({ size, hasError })

		// Use div wrapper when we have toggle button to avoid button inside label
		if (showToggle) {
			return (
				<div className={root({ class: className })}>
					<div className={wrapper()}>
						<input
							type={showPassword ? "text" : "password"}
							className={input()}
							ref={forwardedRef}
							aria-describedby={hasError ? "password-error" : undefined}
							{...rest}
						/>
						<button
							type="button"
							onClick={() => setShowPassword((prev) => !prev)}
							className={cx(
								icon(),
								"cursor-pointer rounded-sm outline-none",
								"hover:text-gray-600 dark:hover:text-gray-300",
								"focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
							)}
							aria-label={showPassword ? "Hide password" : "Show password"}
						>
							{showPassword ? (
								<RiEyeOffLine className="size-5" aria-hidden="true" />
							) : (
								<RiEyeLine className="size-5" aria-hidden="true" />
							)}
						</button>
					</div>
				</div>
			)
		}

		return (
			<div className={root({ class: className })}>
				<label className={wrapper()}>
					<input
						type="password"
						className={input()}
						ref={forwardedRef}
						aria-describedby={hasError ? "password-error" : undefined}
						{...rest}
					/>
				</label>
			</div>
		)
	}
)
PasswordInput.displayName = "PasswordInput"

// ============================================
// Search Input
// ============================================
type SearchInputProps = React.InputHTMLAttributes<HTMLInputElement> &
	InputSharedProps & {
		onClear?: () => void
	}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
	({ className, size, hasError, onClear, value, ...rest }, forwardedRef) => {
		const { root, wrapper, input, icon } = inputVariants({ size, hasError })

		return (
			<div className={root({ class: className })}>
				<label className={wrapper()}>
					<div className={icon()} aria-hidden="true">
						<RiSearchLine className="size-5" />
					</div>
					<input
						type="search"
						className={cx(
							input(),
							"[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
						)}
						ref={forwardedRef}
						value={value}
						role="searchbox"
						aria-label="Search"
						{...rest}
					/>
				</label>
			</div>
		)
	}
)
SearchInput.displayName = "SearchInput"

// ============================================
// Number Input with stepper
// ============================================
type NumberInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> &
	InputSharedProps & {
		min?: number
		max?: number
		step?: number
		value?: number
		onChange?: (value: number) => void
		showStepper?: boolean
	}

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
	(
		{
			className,
			size,
			hasError,
			min,
			max,
			step = 1,
			value = 0,
			onChange,
			showStepper = true,
			disabled,
			...rest
		},
		forwardedRef
	) => {
		const { root, wrapper, input, icon } = inputVariants({ size, hasError })

		const increment = () => {
			const newValue = (value ?? 0) + step
			if (max === undefined || newValue <= max) {
				onChange?.(newValue)
			}
		}

		const decrement = () => {
			const newValue = (value ?? 0) - step
			if (min === undefined || newValue >= min) {
				onChange?.(newValue)
			}
		}

		const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
			const parsed = parseFloat(e.target.value)
			if (!isNaN(parsed)) {
				if (min !== undefined && parsed < min) {
					onChange?.(min)
				} else if (max !== undefined && parsed > max) {
					onChange?.(max)
				} else {
					onChange?.(parsed)
				}
			}
		}

		// Use div wrapper when we have stepper buttons to avoid button inside label
		if (showStepper) {
			return (
				<div className={root({ class: className })}>
					<div className={wrapper()}>
						<button
							type="button"
							onClick={decrement}
							disabled={disabled || (min !== undefined && value <= min)}
							className={cx(
								icon(),
								"cursor-pointer rounded-sm outline-none",
								"hover:text-gray-600 dark:hover:text-gray-300",
								"disabled:cursor-not-allowed disabled:text-gray-300 dark:disabled:text-gray-600",
								"focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
							)}
							aria-label="Decrease value"
						>
							<RiSubtractLine className="size-4" aria-hidden="true" />
						</button>
						<input
							type="number"
							className={cx(
								input(),
								"text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
							)}
							ref={forwardedRef}
							value={value}
							onChange={handleInputChange}
							min={min}
							max={max}
							step={step}
							disabled={disabled}
							aria-valuemin={min}
							aria-valuemax={max}
							aria-valuenow={value}
							{...rest}
						/>
						<button
							type="button"
							onClick={increment}
							disabled={disabled || (max !== undefined && value >= max)}
							className={cx(
								icon(),
								"cursor-pointer rounded-sm outline-none",
								"hover:text-gray-600 dark:hover:text-gray-300",
								"disabled:cursor-not-allowed disabled:text-gray-300 dark:disabled:text-gray-600",
								"focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
							)}
							aria-label="Increase value"
						>
							<RiAddLine className="size-4" aria-hidden="true" />
						</button>
					</div>
				</div>
			)
		}

		return (
			<div className={root({ class: className })}>
				<label className={wrapper()}>
					<input
						type="number"
						className={cx(
							input(),
							"text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
						)}
						ref={forwardedRef}
						value={value}
						onChange={handleInputChange}
						min={min}
						max={max}
						step={step}
						disabled={disabled}
						aria-valuemin={min}
						aria-valuemax={max}
						aria-valuenow={value}
						{...rest}
					/>
				</label>
			</div>
		)
	}
)
NumberInput.displayName = "NumberInput"

// ============================================
// Input with Affix (prefix/suffix)
// ============================================
interface InputWithAffixProps extends Omit<SimpleInputProps, "prefix"> {
	prefix?: React.ReactNode
	suffix?: React.ReactNode
}

const InputWithAffix = React.forwardRef<HTMLInputElement, InputWithAffixProps>(
	({ className, prefix, suffix, hasError, size, inputClassName, ...props }, forwardedRef) => {
		const { root, wrapper, input, affix } = inputVariants({ size, hasError })

		return (
			<div className={root({ class: className })}>
				{prefix && <div className={affix()}>{prefix}</div>}
				<label className={cx(wrapper(), "flex-1")}>
					<input ref={forwardedRef} className={input({ class: inputClassName })} {...props} />
				</label>
				{suffix && <div className={affix()}>{suffix}</div>}
			</div>
		)
	}
)
InputWithAffix.displayName = "InputWithAffix"

export {
	// Compound components
	InputRoot as Root,
	InputWrapper as Wrapper,
	InputEl as El,
	InputIcon as Icon,
	InputAffix as Affix,
	// Simple components
	Input,
	InputWithAffix,
	PasswordInput,
	SearchInput,
	NumberInput,
	// Variants
	inputVariants,
}
