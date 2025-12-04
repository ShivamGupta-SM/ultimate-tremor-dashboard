// Tremor Enhanced DigitInput [v1.0.0]
// New component: OTP/PIN input, verification codes, masked input

"use client"

import React from "react"
import { tv, type VariantProps } from "tailwind-variants"

import { cx, focusInput } from "@/lib/utils"

const digitInputVariants = tv({
	slots: {
		root: "flex items-center",
		input: [
			"flex items-center justify-center rounded-md border text-center font-mono font-semibold outline-none transition-all",
			"border-gray-300 dark:border-gray-700",
			"bg-white dark:bg-gray-950",
			"text-gray-900 dark:text-gray-50",
			"placeholder:text-gray-400 dark:placeholder:text-gray-500",
			focusInput,
		],
		separator: "text-gray-400 dark:text-gray-600",
	},
	variants: {
		size: {
			small: {
				root: "gap-2",
				input: "size-10 text-lg",
				separator: "text-lg",
			},
			medium: {
				root: "gap-2.5",
				input: "size-12 text-xl",
				separator: "text-xl",
			},
			large: {
				root: "gap-3",
				input: "size-14 text-2xl",
				separator: "text-2xl",
			},
		},
		hasError: {
			true: {
				input: "border-red-500 focus:border-red-500 focus:ring-red-500/20 dark:border-red-500",
			},
		},
		disabled: {
			true: {
				input: "cursor-not-allowed opacity-50",
			},
		},
	},
	defaultVariants: {
		size: "medium",
	},
})

type DigitInputVariantProps = VariantProps<typeof digitInputVariants>

// ============================================
// DigitInput (OTP Input)
// ============================================
interface DigitInputProps
	extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
		DigitInputVariantProps {
	length?: number
	value?: string
	onChange?: (value: string) => void
	onComplete?: (value: string) => void
	autoFocus?: boolean
	disabled?: boolean
	masked?: boolean
	type?: "numeric" | "alphanumeric"
	separator?: number | number[] // Position(s) to show separator
	separatorChar?: string
}

function DigitInput({
	length = 6,
	value = "",
	onChange,
	onComplete,
	autoFocus = false,
	disabled = false,
	masked = false,
	type = "numeric",
	separator,
	separatorChar = "-",
	size = "medium",
	hasError,
	className,
	...props
}: DigitInputProps) {
	const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])

	// Use controlled pattern - derive value array directly from prop
	// Only use internal state when component is uncontrolled (no onChange provided)
	const isControlled = onChange !== undefined
	const [uncontrolledValue, setUncontrolledValue] = React.useState<string[]>(() =>
		value.split("").slice(0, length)
	)

	// For controlled mode, always derive from prop; for uncontrolled, use internal state
	const internalValue = isControlled ? value.split("").slice(0, length) : uncontrolledValue

	const {
		root,
		input,
		separator: separatorClass,
	} = digitInputVariants({
		size,
		hasError,
		disabled,
	})

	// Auto focus first input
	React.useEffect(() => {
		if (autoFocus && inputRefs.current[0]) {
			inputRefs.current[0].focus()
		}
	}, [autoFocus])

	const isValidInput = (char: string): boolean => {
		if (type === "numeric") {
			return /^[0-9]$/.test(char)
		}
		return /^[a-zA-Z0-9]$/.test(char)
	}

	const updateValue = (newValue: string[]) => {
		// For uncontrolled mode, update internal state
		if (!isControlled) {
			setUncontrolledValue(newValue)
		}

		const stringValue = newValue.join("")
		onChange?.(stringValue)

		if (stringValue.length === length && newValue.every(Boolean)) {
			onComplete?.(stringValue)
		}
	}

	const focusDigitInput = (index: number) => {
		if (index >= 0 && index < length) {
			inputRefs.current[index]?.focus()
		}
	}

	const handleChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
		const inputValue = e.target.value
		const char = inputValue.slice(-1)

		if (!isValidInput(char)) return

		const newValue = [...internalValue]
		newValue[index] = type === "alphanumeric" ? char.toUpperCase() : char
		updateValue(newValue)

		// Move to next input
		if (char && index < length - 1) {
			focusDigitInput(index + 1)
		}
	}

	const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
		switch (e.key) {
			case "Backspace": {
				e.preventDefault()
				const newValue = [...internalValue]
				if (internalValue[index]) {
					newValue[index] = ""
					updateValue(newValue)
				} else if (index > 0) {
					newValue[index - 1] = ""
					updateValue(newValue)
					focusDigitInput(index - 1)
				}
				break
			}
			case "ArrowLeft":
				e.preventDefault()
				focusDigitInput(index - 1)
				break
			case "ArrowRight":
				e.preventDefault()
				focusDigitInput(index + 1)
				break
			case "Delete": {
				e.preventDefault()
				const delValue = [...internalValue]
				delValue[index] = ""
				updateValue(delValue)
				break
			}
		}
	}

	const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
		e.preventDefault()
		const pastedData = e.clipboardData.getData("text").slice(0, length)
		const chars = pastedData.split("").filter(isValidInput)

		if (chars.length > 0) {
			const newValue = [...internalValue]
			chars.forEach((char, i) => {
				if (i < length) {
					newValue[i] = type === "alphanumeric" ? char.toUpperCase() : char
				}
			})
			updateValue(newValue)
			focusDigitInput(Math.min(chars.length, length - 1))
		}
	}

	const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
		e.target.select()
	}

	const getSeparatorPositions = (): number[] => {
		if (!separator) return []
		return Array.isArray(separator) ? separator : [separator]
	}

	const separatorPositions = getSeparatorPositions()

	return (
		<div className={root({ class: className })} {...props}>
			{Array.from({ length }).map((_, index) => (
				<React.Fragment key={index}>
					<input
						ref={(el) => {
							inputRefs.current[index] = el
						}}
						type={masked ? "password" : "text"}
						inputMode={type === "numeric" ? "numeric" : "text"}
						maxLength={1}
						value={internalValue[index] || ""}
						onChange={(e) => handleChange(index, e)}
						onKeyDown={(e) => handleKeyDown(index, e)}
						onPaste={handlePaste}
						onFocus={handleFocus}
						disabled={disabled}
						className={input()}
						aria-label={`Digit ${index + 1}`}
					/>
					{separatorPositions.includes(index + 1) && index < length - 1 && (
						<span className={separatorClass()}>{separatorChar}</span>
					)}
				</React.Fragment>
			))}
		</div>
	)
}
DigitInput.displayName = "DigitInput"

// ============================================
// OTP Input (preset for 6-digit verification)
// ============================================
interface OTPInputProps extends Omit<DigitInputProps, "length" | "separator" | "type"> {
	length?: 4 | 6 | 8
}

function OTPInput({ length = 6, ...props }: OTPInputProps) {
	return (
		<DigitInput
			length={length}
			type="numeric"
			separator={length === 6 ? 3 : undefined}
			{...props}
		/>
	)
}
OTPInput.displayName = "OTPInput"

// ============================================
// PIN Input (preset for masked 4-digit PIN)
// ============================================
interface PINInputProps extends Omit<DigitInputProps, "length" | "masked" | "type"> {}

function PINInput(props: PINInputProps) {
	return <DigitInput length={4} masked type="numeric" {...props} />
}
PINInput.displayName = "PINInput"

// ============================================
// Verification Code Input (with label)
// ============================================
interface VerificationCodeInputProps extends DigitInputProps {
	label?: string
	description?: string
	error?: string
	onResend?: () => void
	resendLabel?: string
	resendCooldown?: number
}

function VerificationCodeInput({
	label = "Verification Code",
	description,
	error,
	onResend,
	resendLabel = "Resend code",
	resendCooldown = 60,
	hasError,
	...props
}: VerificationCodeInputProps) {
	const [cooldown, setCooldown] = React.useState(0)

	React.useEffect(() => {
		if (cooldown > 0) {
			const timer = setTimeout(() => setCooldown(cooldown - 1), 1000)
			return () => clearTimeout(timer)
		}
	}, [cooldown])

	const handleResend = () => {
		if (cooldown === 0) {
			onResend?.()
			setCooldown(resendCooldown)
		}
	}

	return (
		<div className="flex flex-col gap-3">
			{/* Label */}
			{label && (
				<label className="text-sm font-medium text-gray-900 dark:text-gray-50">{label}</label>
			)}

			{/* Description */}
			{description && <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>}

			{/* Input */}
			<DigitInput hasError={hasError || !!error} {...props} />

			{/* Error */}
			{error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

			{/* Resend button */}
			{onResend && (
				<button
					type="button"
					onClick={handleResend}
					disabled={cooldown > 0}
					className={cx(
						"text-sm font-medium transition-colors",
						cooldown > 0
							? "text-gray-400 dark:text-gray-600"
							: "text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
					)}
				>
					{cooldown > 0 ? `${resendLabel} (${cooldown}s)` : resendLabel}
				</button>
			)}
		</div>
	)
}
VerificationCodeInput.displayName = "VerificationCodeInput"

// ============================================
// Credit Card Input (4 groups of 4)
// ============================================
interface CreditCardInputProps extends Omit<DigitInputProps, "length" | "separator" | "type"> {}

function CreditCardInput(props: CreditCardInputProps) {
	return (
		<DigitInput
			length={16}
			type="numeric"
			separator={[4, 8, 12]}
			separatorChar=" "
			size="small"
			{...props}
		/>
	)
}
CreditCardInput.displayName = "CreditCardInput"

export {
	CreditCardInput,
	DigitInput,
	digitInputVariants,
	OTPInput,
	PINInput,
	VerificationCodeInput,
	type DigitInputProps,
}
