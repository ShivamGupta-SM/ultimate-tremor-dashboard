// Tremor Forgot Password [v1.0.0]
// Simple forgot password form

"use client"

import { RiArrowLeftLine } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function ForgotPassword01() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-sm">
					<h3 className="text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Forgot your password?
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						No worries, we'll send you reset instructions.
					</p>
					<form action="#" method="post" className="mt-6 space-y-4">
						<div>
							<Label htmlFor="email" className="font-medium">
								Email
							</Label>
							<Input
								type="email"
								id="email"
								name="email"
								autoComplete="email"
								placeholder="john@company.com"
								className="mt-2"
								required
							/>
						</div>
						<Button type="submit" className="w-full">
							Send reset link
						</Button>
					</form>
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
		</div>
	)
}
