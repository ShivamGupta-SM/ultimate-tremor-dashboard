// Tremor Email Verification [v1.0.0]
// Email verification with OTP code input

"use client"

import { RiArrowLeftLine, RiDonutChartFill, RiMailLine } from "@remixicon/react"
import React from "react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { cx, focusInput } from "@/lib/utils"

export default function EmailVerification02() {
	const [code, setCode] = React.useState<string[]>(Array(6).fill(""))
	const [countdown, setCountdown] = React.useState(60)
	const [canResend, setCanResend] = React.useState(false)
	const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])

	React.useEffect(() => {
		if (countdown > 0) {
			const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
			return () => clearTimeout(timer)
		} else {
			setCanResend(true)
		}
	}, [countdown])

	const handleResend = () => {
		setCountdown(60)
		setCanResend(false)
		// Trigger resend logic
	}

	const handleChange = (index: number, value: string) => {
		if (!/^\d*$/.test(value)) return

		const newCode = [...code]
		newCode[index] = value.slice(-1)
		setCode(newCode)

		if (value && index < 5) {
			inputRefs.current[index + 1]?.focus()
		}
	}

	const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === "Backspace" && !code[index] && index > 0) {
			inputRefs.current[index - 1]?.focus()
		}
		if (e.key === "ArrowLeft" && index > 0) {
			inputRefs.current[index - 1]?.focus()
		}
		if (e.key === "ArrowRight" && index < 5) {
			inputRefs.current[index + 1]?.focus()
		}
	}

	const handlePaste = (e: React.ClipboardEvent) => {
		e.preventDefault()
		const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6)
		const newCode = [...code]
		for (let i = 0; i < pastedData.length; i++) {
			newCode[i] = pastedData[i]
		}
		setCode(newCode)
		inputRefs.current[Math.min(pastedData.length, 5)]?.focus()
	}

	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-md">
					<div className="flex items-center justify-center space-x-2.5">
						<RiDonutChartFill
							className="size-7 text-gray-900 dark:text-gray-50"
							aria-hidden={true}
						/>
						<p className="font-medium text-gray-900 dark:text-gray-50">Company</p>
					</div>
				</div>
				<Card className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
					<div className="mx-auto flex size-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
						<RiMailLine className="size-6 text-blue-600 dark:text-blue-400" aria-hidden={true} />
					</div>
					<h3 className="mt-4 text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Verify your email
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						We've sent a 6-digit code to{" "}
						<span className="font-medium text-gray-900 dark:text-gray-50">john@company.com</span>
					</p>
					<form action="#" method="post" className="mt-6">
						<div className="flex items-center justify-center gap-2">
							{code.map((digit, index) => (
								<input
									key={index}
									ref={(el) => {
										inputRefs.current[index] = el
									}}
									type="text"
									inputMode="numeric"
									maxLength={1}
									value={digit}
									onChange={(e) => handleChange(index, e.target.value)}
									onKeyDown={(e) => handleKeyDown(index, e)}
									onPaste={handlePaste}
									className={cx(
										"flex size-11 items-center justify-center rounded-md border text-center font-mono text-lg font-semibold outline-none transition-all",
										"border-gray-300 dark:border-gray-700",
										"bg-white dark:bg-gray-950",
										"text-gray-900 dark:text-gray-50",
										focusInput
									)}
									aria-label={`Digit ${index + 1}`}
								/>
							))}
						</div>
						<Button type="submit" className="mt-6 w-full">
							Verify email
						</Button>
					</form>
					<div className="mt-6 text-center">
						<p className="text-sm text-gray-500 dark:text-gray-500">
							Didn't receive the code?{" "}
							{canResend ? (
								<button
									type="button"
									onClick={handleResend}
									className="font-medium text-blue-500 hover:text-blue-600 dark:text-blue-500 dark:hover:text-blue-600"
								>
									Resend code
								</button>
							) : (
								<span className="text-gray-400 dark:text-gray-600">Resend in {countdown}s</span>
							)}
						</p>
					</div>
				</Card>
				<div className="mt-6 text-center">
					<a
						href="#"
						className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
					>
						<RiArrowLeftLine className="size-4" aria-hidden={true} />
						Back to sign in
					</a>
				</div>
			</div>
		</div>
	)
}
