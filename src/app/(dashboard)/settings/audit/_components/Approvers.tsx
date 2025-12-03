"use client"

import { Card } from "@/components/Card"

export default function Approvers() {
	return (
		<section>
			<h2 className="text-lg font-semibold text-gray-900 dark:text-gray-50">Approvers</h2>
			<p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
				Configure approval workflows and designated approvers.
			</p>
			<Card className="mt-4">
				<p className="text-sm text-gray-500 dark:text-gray-400">
					Approver configuration will be available here.
				</p>
			</Card>
		</section>
	)
}
