// Tremor API Keys Management [v1.0.0]
// API keys list with create and manage capabilities

"use client"

import {
	RiAddLine,
	RiDeleteBinLine,
	RiEyeLine,
	RiEyeOffLine,
	RiFileCopyLine,
	RiKeyLine,
} from "@remixicon/react"
import React from "react"

import { Badge } from "@/components/Badge"
import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/Dialog"
import { Divider } from "@/components/Divider"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeaderCell,
	TableRoot,
	TableRow,
} from "@/components/Table"

const apiKeys = [
	{
		id: 1,
		name: "Production API Key",
		key: "sk_live_************************",
		created: "Dec 1, 2024",
		lastUsed: "2 hours ago",
		status: "active",
	},
	{
		id: 2,
		name: "Development API Key",
		key: "sk_test_************************",
		created: "Nov 15, 2024",
		lastUsed: "5 days ago",
		status: "active",
	},
	{
		id: 3,
		name: "CI/CD Pipeline Key",
		key: "sk_live_************************",
		created: "Oct 20, 2024",
		lastUsed: "Never",
		status: "inactive",
	},
]

export default function ApiKeys01() {
	const [showNewKey, setShowNewKey] = React.useState(false)
	const [newKeyName, setNewKeyName] = React.useState("")
	const generatedKey = "sk_example_XXXXXXXXXXXXXXXXXXXX"

	return (
		<div className="obfuscate">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">API Keys</h1>
					<p className="mt-2 text-sm/6 text-gray-500 dark:text-gray-500">
						Manage API keys for programmatic access to your account. Keep your keys secure and never
						share them publicly.
					</p>
				</div>
				<Dialog>
					<DialogTrigger asChild>
						<Button>
							<RiAddLine className="mr-1.5 size-4" />
							Create API Key
						</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Create New API Key</DialogTitle>
							<DialogDescription>
								Create a new API key for programmatic access to your account.
							</DialogDescription>
						</DialogHeader>
						{!showNewKey ? (
							<>
								<div className="space-y-4">
									<div>
										<Label htmlFor="key-name" className="font-medium">
											Key Name
										</Label>
										<Input
											type="text"
											id="key-name"
											placeholder="e.g., Production API Key"
											className="mt-2"
											value={newKeyName}
											onChange={(e) => setNewKeyName(e.target.value)}
										/>
										<p className="mt-1 text-xs text-gray-500">
											A descriptive name to identify this key
										</p>
									</div>
								</div>
								<DialogFooter>
									<DialogClose asChild>
										<Button variant="secondary">Cancel</Button>
									</DialogClose>
									<Button onClick={() => setShowNewKey(true)}>Create Key</Button>
								</DialogFooter>
							</>
						) : (
							<>
								<div className="space-y-4">
									<div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
										<p className="text-sm font-medium text-green-800 dark:text-green-200">
											Your API key has been created!
										</p>
										<p className="mt-1 text-xs text-green-700 dark:text-green-300">
											Make sure to copy it now. You won't be able to see it again.
										</p>
									</div>
									<div>
										<Label className="font-medium">Your API Key</Label>
										<div className="mt-2 flex gap-2">
											<Input
												type="text"
												value={generatedKey}
												readOnly
												className="flex-1 font-mono text-sm"
											/>
											<Button variant="secondary">
												<RiFileCopyLine className="size-4" />
											</Button>
										</div>
									</div>
								</div>
								<DialogFooter>
									<DialogClose asChild>
										<Button
											onClick={() => {
												setShowNewKey(false)
												setNewKeyName("")
											}}
										>
											Done
										</Button>
									</DialogClose>
								</DialogFooter>
							</>
						)}
					</DialogContent>
				</Dialog>
			</div>

			<Card className="mt-8">
				<TableRoot>
					<Table>
						<TableHead>
							<TableRow>
								<TableHeaderCell>Name</TableHeaderCell>
								<TableHeaderCell>Key</TableHeaderCell>
								<TableHeaderCell>Created</TableHeaderCell>
								<TableHeaderCell>Last Used</TableHeaderCell>
								<TableHeaderCell>Status</TableHeaderCell>
								<TableHeaderCell>Actions</TableHeaderCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{apiKeys.map((apiKey) => (
								<TableRow key={apiKey.id}>
									<TableCell>
										<div className="flex items-center gap-3">
											<div className="flex size-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
												<RiKeyLine className="size-4 text-gray-600 dark:text-gray-400" />
											</div>
											<span className="font-medium text-gray-900 dark:text-gray-50">
												{apiKey.name}
											</span>
										</div>
									</TableCell>
									<TableCell>
										<code className="rounded bg-gray-100 px-2 py-1 font-mono text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
											{apiKey.key}
										</code>
									</TableCell>
									<TableCell className="text-gray-500">{apiKey.created}</TableCell>
									<TableCell className="text-gray-500">{apiKey.lastUsed}</TableCell>
									<TableCell>
										<Badge
											variant={apiKey.status === "active" ? "success" : "neutral"}
											className="rounded-full capitalize"
										>
											{apiKey.status}
										</Badge>
									</TableCell>
									<TableCell>
										<div className="flex gap-1">
											<Button variant="ghost" size="sm">
												<RiFileCopyLine className="size-4 text-gray-500" />
											</Button>
											<Button variant="ghost" size="sm">
												<RiDeleteBinLine className="size-4 text-gray-500 hover:text-red-500" />
											</Button>
										</div>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableRoot>
			</Card>

			{/* API Documentation Link */}
			<Card className="mt-6">
				<div className="flex items-center justify-between">
					<div>
						<h3 className="font-semibold text-gray-900 dark:text-gray-50">API Documentation</h3>
						<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
							Learn how to authenticate and make API requests with your keys.
						</p>
					</div>
					<Button variant="secondary" asChild>
						<a href="#">View Documentation</a>
					</Button>
				</div>
			</Card>
		</div>
	)
}
