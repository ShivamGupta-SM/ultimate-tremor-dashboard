// Tremor Magic Link [v1.0.0]
// Magic link sent confirmation

"use client"

import { RiArrowLeftLine, RiMailSendLine } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"

export default function MagicLink02() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<Card className="sm:mx-auto sm:w-full sm:max-w-md">
					<div className="mx-auto flex size-14 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
						<RiMailSendLine
							className="size-7 text-blue-600 dark:text-blue-400"
							aria-hidden={true}
						/>
					</div>
					<h3 className="mt-4 text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Check your email
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						We've sent a magic link to
					</p>
					<p className="mt-1 text-center text-sm font-medium text-gray-900 dark:text-gray-50">
						john@company.com
					</p>
					<p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-500">
						Click the link in the email to sign in to your account. The link will expire in 10
						minutes.
					</p>
					<div className="mt-6 space-y-3">
						<Button asChild variant="secondary" className="w-full">
							<a href="https://mail.google.com" target="_blank" rel="noopener noreferrer">
								Open email app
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
