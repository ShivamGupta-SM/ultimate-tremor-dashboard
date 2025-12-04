// Tremor Email Verification [v1.0.0]
// Email verification sent confirmation

"use client"

import { RiArrowLeftLine, RiMailCheckLine, RiMailLine } from "@remixicon/react"

import { Button } from "@/components/Button"

export default function EmailVerification01() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-sm">
					<div className="mx-auto flex size-14 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
						<RiMailCheckLine
							className="size-7 text-blue-600 dark:text-blue-400"
							aria-hidden={true}
						/>
					</div>
					<h3 className="mt-4 text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Check your email
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						We've sent a verification link to
					</p>
					<p className="mt-1 text-center text-sm font-medium text-gray-900 dark:text-gray-50">
						john@company.com
					</p>
					<div className="mt-6 space-y-3">
						<Button asChild className="w-full">
							<a href="https://mail.google.com" target="_blank" rel="noopener noreferrer">
								<span className="inline-flex items-center gap-2">
									<RiMailLine className="size-4" aria-hidden={true} />
									Open email app
								</span>
							</a>
						</Button>
						<p className="text-center text-sm text-gray-500 dark:text-gray-500">
							Didn't receive the email?{" "}
							<button
								type="button"
								className="font-medium text-blue-500 hover:text-blue-600 dark:text-blue-500 dark:hover:text-blue-600"
							>
								Click to resend
							</button>
						</p>
					</div>
					<div className="mt-8 text-center">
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
