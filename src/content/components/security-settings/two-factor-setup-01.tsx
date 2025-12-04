// Tremor Two-Factor Setup [v1.0.0]
// 2FA setup wizard with QR code

"use client"

import { RiCheckLine, RiFileCopyLine, RiQrCodeLine } from "@remixicon/react"
import React from "react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"
import { cx, focusInput } from "@/lib/utils"

export default function TwoFactorSetup01() {
	const [step, setStep] = React.useState(1)
	const [code, setCode] = React.useState<string[]>(Array(6).fill(""))
	const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])
	const secretKey = "JBSWY3DPEHPK3PXP"

	const handleCodeChange = (index: number, value: string) => {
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
	}

	return (
		<div className="obfuscate">
			<div className="mx-auto max-w-lg">
				<h1 className="text-center text-lg font-bold text-gray-900 dark:text-gray-50">
					Set Up Two-Factor Authentication
				</h1>
				<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
					Secure your account with an authenticator app
				</p>

				{/* Progress Steps */}
				<div className="mt-8 flex items-center justify-center gap-2">
					{[1, 2, 3].map((s) => (
						<React.Fragment key={s}>
							<div
								className={cx(
									"flex size-8 items-center justify-center rounded-full text-sm font-medium",
									step >= s
										? "bg-blue-500 text-white"
										: "bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
								)}
							>
								{step > s ? <RiCheckLine className="size-4" /> : s}
							</div>
							{s < 3 && (
								<div
									className={cx(
										"h-0.5 w-12",
										step > s ? "bg-blue-500" : "bg-gray-200 dark:bg-gray-800"
									)}
								/>
							)}
						</React.Fragment>
					))}
				</div>

				<Card className="mt-8">
					{step === 1 && (
						<div className="text-center">
							<h2 className="font-semibold text-gray-900 dark:text-gray-50">
								Download an Authenticator App
							</h2>
							<p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
								Install an authenticator app on your mobile device if you don't have one.
							</p>
							<div className="mt-6 grid gap-3 sm:grid-cols-2">
								<a
									href="#"
									className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-900"
								>
									Google Authenticator
								</a>
								<a
									href="#"
									className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-800 dark:text-gray-300 dark:hover:bg-gray-900"
								>
									Authy
								</a>
							</div>
							<Button className="mt-6 w-full" onClick={() => setStep(2)}>
								Continue
							</Button>
						</div>
					)}

					{step === 2 && (
						<div className="text-center">
							<h2 className="font-semibold text-gray-900 dark:text-gray-50">Scan QR Code</h2>
							<p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
								Scan this QR code with your authenticator app
							</p>
							<div className="mx-auto mt-6 flex size-48 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
								<RiQrCodeLine className="size-32 text-gray-400 dark:text-gray-600" />
							</div>
							<div className="mt-6">
								<p className="text-xs text-gray-500 dark:text-gray-500">
									Can't scan? Enter this code manually:
								</p>
								<div className="mt-2 flex items-center justify-center gap-2">
									<code className="rounded bg-gray-100 px-3 py-1.5 font-mono text-sm text-gray-900 dark:bg-gray-800 dark:text-gray-50">
										{secretKey}
									</code>
									<Button variant="ghost" size="sm">
										<RiFileCopyLine className="size-4" />
									</Button>
								</div>
							</div>
							<div className="mt-6 flex gap-3">
								<Button variant="secondary" className="flex-1" onClick={() => setStep(1)}>
									Back
								</Button>
								<Button className="flex-1" onClick={() => setStep(3)}>
									Continue
								</Button>
							</div>
						</div>
					)}

					{step === 3 && (
						<div className="text-center">
							<h2 className="font-semibold text-gray-900 dark:text-gray-50">Verify Setup</h2>
							<p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
								Enter the 6-digit code from your authenticator app
							</p>
							<div className="mt-6 flex items-center justify-center gap-2">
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
										onChange={(e) => handleCodeChange(index, e.target.value)}
										onKeyDown={(e) => handleKeyDown(index, e)}
										className={cx(
											"flex size-12 items-center justify-center rounded-md border text-center font-mono text-xl font-semibold outline-none transition-all",
											"border-gray-300 dark:border-gray-700",
											"bg-white dark:bg-gray-950",
											"text-gray-900 dark:text-gray-50",
											focusInput
										)}
									/>
								))}
							</div>
							<div className="mt-6 flex gap-3">
								<Button variant="secondary" className="flex-1" onClick={() => setStep(2)}>
									Back
								</Button>
								<Button className="flex-1">Enable 2FA</Button>
							</div>
						</div>
					)}
				</Card>
			</div>
		</div>
	)
}
