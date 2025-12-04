// Tremor Reset Password [v1.0.0]
// Reset password with password strength indicator

"use client"

import { RiCheckLine, RiCloseLine, RiDonutChartFill } from "@remixicon/react"
import { useState } from "react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"
import { cx } from "@/lib/utils"

const passwordRequirements = [
	{ id: "length", label: "At least 8 characters", test: (pwd: string) => pwd.length >= 8 },
	{ id: "uppercase", label: "One uppercase letter", test: (pwd: string) => /[A-Z]/.test(pwd) },
	{ id: "lowercase", label: "One lowercase letter", test: (pwd: string) => /[a-z]/.test(pwd) },
	{ id: "number", label: "One number", test: (pwd: string) => /\d/.test(pwd) },
	{
		id: "special",
		label: "One special character",
		test: (pwd: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pwd),
	},
]

export default function ResetPassword02() {
	const [password, setPassword] = useState("")
	const [confirmPassword, setConfirmPassword] = useState("")

	const getStrength = () => {
		const passed = passwordRequirements.filter((req) => req.test(password)).length
		if (passed === 0) return 0
		if (passed <= 2) return 1
		if (passed <= 4) return 2
		return 3
	}

	const strength = getStrength()
	const strengthLabels = ["Weak", "Fair", "Good", "Strong"]
	const strengthColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500"]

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
					<h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
						Create new password
					</h3>
					<p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
						Please create a secure password for your account.
					</p>
					<form action="#" method="post" className="mt-6 space-y-4">
						<div>
							<Label htmlFor="password" className="font-medium">
								New password
							</Label>
							<Input
								type="password"
								id="password"
								name="password"
								autoComplete="new-password"
								placeholder="Enter new password"
								className="mt-2"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								required
							/>
							{/* Password strength indicator */}
							{password && (
								<div className="mt-3">
									<div className="flex items-center justify-between">
										<div className="flex gap-1">
											{[0, 1, 2, 3].map((level) => (
												<div
													key={level}
													className={cx(
														"h-1.5 w-8 rounded-full transition-colors",
														level <= strength
															? strengthColors[strength]
															: "bg-gray-200 dark:bg-gray-700"
													)}
												/>
											))}
										</div>
										<span
											className={cx(
												"text-xs font-medium",
												strength === 0 && "text-red-500",
												strength === 1 && "text-orange-500",
												strength === 2 && "text-yellow-500",
												strength === 3 && "text-green-500"
											)}
										>
											{strengthLabels[strength]}
										</span>
									</div>
									<ul className="mt-3 space-y-1.5">
										{passwordRequirements.map((req) => {
											const passed = req.test(password)
											return (
												<li
													key={req.id}
													className={cx(
														"flex items-center gap-2 text-xs",
														passed
															? "text-green-600 dark:text-green-400"
															: "text-gray-500 dark:text-gray-400"
													)}
												>
													{passed ? (
														<RiCheckLine className="size-3.5" />
													) : (
														<RiCloseLine className="size-3.5" />
													)}
													{req.label}
												</li>
											)
										})}
									</ul>
								</div>
							)}
						</div>
						<div>
							<Label htmlFor="confirm-password" className="font-medium">
								Confirm new password
							</Label>
							<Input
								type="password"
								id="confirm-password"
								name="confirm-password"
								autoComplete="new-password"
								placeholder="Confirm new password"
								className="mt-2"
								value={confirmPassword}
								onChange={(e) => setConfirmPassword(e.target.value)}
								required
							/>
							{confirmPassword && password !== confirmPassword && (
								<p className="mt-1 text-xs text-red-500">Passwords do not match</p>
							)}
						</div>
						<Button
							type="submit"
							className="w-full"
							disabled={strength < 2 || password !== confirmPassword}
						>
							Reset password
						</Button>
					</form>
				</Card>
			</div>
		</div>
	)
}
