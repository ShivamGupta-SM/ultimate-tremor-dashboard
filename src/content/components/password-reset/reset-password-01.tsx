// Tremor Reset Password [v1.0.0]
// Simple reset password form with new password fields

"use client"

import { RiLockPasswordLine } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function ResetPassword01() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-sm">
					<div className="mx-auto flex size-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
						<RiLockPasswordLine
							className="size-6 text-blue-600 dark:text-blue-400"
							aria-hidden={true}
						/>
					</div>
					<h3 className="mt-4 text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Set new password
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						Your new password must be different from previously used passwords.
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
								required
							/>
							<p className="mt-1 text-xs text-gray-500">Must be at least 8 characters</p>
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
								required
							/>
						</div>
						<Button type="submit" className="w-full">
							Reset password
						</Button>
					</form>
					<p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-500">
						Remember your password?{" "}
						<a
							href="#"
							className="font-medium text-blue-500 hover:text-blue-600 dark:text-blue-500 dark:hover:text-blue-600"
						>
							Sign in
						</a>
					</p>
				</div>
			</div>
		</div>
	)
}
