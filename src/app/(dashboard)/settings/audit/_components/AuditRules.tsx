"use client"

import { Card } from "@/components/Card"

export default function AuditRules() {
	return (
		<section>
			<h2 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Audit Rules</h2>
			<p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
				Define rules for auditing transactions and activities.
			</p>
			<Card className="mt-4">
				<p className="text-sm text-gray-500 dark:text-gray-400">
					Audit rules configuration will be available here.
				</p>
			</Card>
		</section>
	)
}
