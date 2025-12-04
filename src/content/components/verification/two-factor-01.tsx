// Tremor Two-Factor Authentication [v1.0.0]
// Simple 2FA verification with manual code input

"use client"

import { RiArrowLeftLine, RiShieldKeyholeLine } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function TwoFactor01() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-sm">
					<div className="mx-auto flex size-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
						<RiShieldKeyholeLine
							className="size-6 text-blue-600 dark:text-blue-400"
							aria-hidden={true}
						/>
					</div>
					<h3 className="mt-4 text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Two-factor authentication
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						Enter the 6-digit code from your authenticator app
					</p>
					<form action="#" method="post" className="mt-6 space-y-4">
						<div>
							<Label htmlFor="code" className="font-medium">
								Verification code
							</Label>
							<Input
								type="text"
								id="code"
								name="code"
								placeholder="000000"
								className="mt-2 text-center font-mono text-lg tracking-widest"
								maxLength={6}
								pattern="[0-9]{6}"
								inputMode="numeric"
								autoComplete="one-time-code"
								required
							/>
						</div>
						<Button type="submit" className="w-full">
							Verify
						</Button>
					</form>
					<div className="mt-6 space-y-4">
						<p className="text-center text-sm text-gray-500 dark:text-gray-500">
							Can't access your authenticator app?{" "}
							<a
								href="#"
								className="font-medium text-blue-500 hover:text-blue-600 dark:text-blue-500 dark:hover:text-blue-600"
							>
								Use recovery code
							</a>
						</p>
						<div className="text-center">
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
			</div>
		</div>
	)
}
