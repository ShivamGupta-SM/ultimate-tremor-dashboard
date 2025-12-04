// Tremor Magic Link [v1.0.0]
// Simple magic link request form

"use client"

import { RiArrowLeftLine, RiMagicLine } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function MagicLink01() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-sm">
					<div className="mx-auto flex size-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
						<RiMagicLine className="size-6 text-blue-600 dark:text-blue-400" aria-hidden={true} />
					</div>
					<h3 className="mt-4 text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Sign in with Magic Link
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						Enter your email and we'll send you a secure link to sign in
					</p>
					<form action="#" method="post" className="mt-6 space-y-4">
						<div>
							<Label htmlFor="email" className="font-medium">
								Email address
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
							Send magic link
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
