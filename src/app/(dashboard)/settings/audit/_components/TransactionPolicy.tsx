"use client"

import { Card } from "@/components/Card"

export default function TransactionPolicy() {
	return (
		<section>
			<h2 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Transaction Policy</h2>
			<p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
				Set policies for transaction limits and requirements.
			</p>
			<Card className="mt-4">
				<p className="text-sm text-gray-500 dark:text-gray-400">
					Transaction policy configuration will be available here.
				</p>
			</Card>
		</section>
	)
}
