// Tremor Email Verification [v1.0.0]
// Email verification success state

"use client"

import { RiCheckLine, RiDonutChartFill } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"

export default function EmailVerification03() {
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
					<div className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
						<RiCheckLine className="size-8 text-green-600 dark:text-green-400" aria-hidden={true} />
					</div>
					<h3 className="mt-4 text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Email verified!
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						Your email has been successfully verified. You can now access all features of your
						account.
					</p>
					<Button asChild className="mt-6 w-full">
						<a href="#">Continue to dashboard</a>
					</Button>
				</Card>
			</div>
		</div>
	)
}
