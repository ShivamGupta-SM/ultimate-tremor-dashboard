// Tremor Organization Settings [v1.0.0]
// Organization profile and settings management

"use client"

import {
	RiBuilding2Line,
	RiCameraLine,
	RiDeleteBinLine,
	RiErrorWarningLine,
} from "@remixicon/react"
import React from "react"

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
import { Textarea } from "@/components/Textarea"

export default function OrganizationSettings01() {
	const [deleteConfirm, setDeleteConfirm] = React.useState("")

	return (
		<div className="obfuscate">
			<h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">Organization Settings</h1>
			<p className="mt-2 text-sm/6 text-gray-500 dark:text-gray-500">
				Manage your organization's profile and settings.
			</p>

			<div className="mt-8 space-y-8">
				{/* Organization Logo */}
				<Card>
					<div className="flex items-start justify-between">
						<div>
							<h2 className="font-semibold text-gray-900 dark:text-gray-50">Organization Logo</h2>
							<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
								This logo will be displayed across your organization's workspace.
							</p>
						</div>
						<div className="relative">
							<div className="flex size-20 items-center justify-center overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
								<RiBuilding2Line className="size-8 text-gray-400" />
							</div>
							<button
								type="button"
								className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:ring-gray-700 dark:hover:bg-gray-700"
							>
								<RiCameraLine className="size-4 text-gray-600 dark:text-gray-400" />
							</button>
						</div>
					</div>
					<Divider />
					<div className="flex items-center justify-between">
						<p className="text-xs text-gray-500 dark:text-gray-500">
							JPG, GIF or PNG. Max size 2MB. Recommended: 256x256px
						</p>
						<div className="flex gap-2">
							<Button variant="secondary" size="sm">
								<RiDeleteBinLine className="mr-1.5 size-4" />
								Remove
							</Button>
							<Button size="sm">Upload new</Button>
						</div>
					</div>
				</Card>

				{/* Organization Details */}
				<Card>
					<h2 className="font-semibold text-gray-900 dark:text-gray-50">Organization Details</h2>
					<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
						Update your organization's information.
					</p>
					<form action="#" method="post" className="mt-6 space-y-4">
						<div>
							<Label htmlFor="org-name" className="font-medium">
								Organization Name
							</Label>
							<Input
								type="text"
								id="org-name"
								name="org-name"
								defaultValue="Acme Corporation"
								className="mt-2"
							/>
						</div>
						<div>
							<Label htmlFor="org-slug" className="font-medium">
								Organization Slug
							</Label>
							<Input
								type="text"
								id="org-slug"
								name="org-slug"
								defaultValue="acme-corp"
								className="mt-2"
							/>
							<p className="mt-1 text-xs text-gray-500">
								Used in URLs: yourapp.com/org/<strong>acme-corp</strong>
							</p>
						</div>
						<div>
							<Label htmlFor="org-description" className="font-medium">
								Description
							</Label>
							<Textarea
								id="org-description"
								name="org-description"
								placeholder="Describe your organization..."
								className="mt-2"
								rows={3}
							/>
						</div>
						<div>
							<Label htmlFor="org-website" className="font-medium">
								Website
							</Label>
							<Input
								type="url"
								id="org-website"
								name="org-website"
								placeholder="https://example.com"
								className="mt-2"
							/>
						</div>
						<Divider />
						<div className="flex justify-end">
							<Button type="submit">Save changes</Button>
						</div>
					</form>
				</Card>

				{/* Billing Contact */}
				<Card>
					<h2 className="font-semibold text-gray-900 dark:text-gray-50">Billing Contact</h2>
					<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
						This email will receive invoices and billing notifications.
					</p>
					<form action="#" method="post" className="mt-6 space-y-4">
						<div>
							<Label htmlFor="billing-email" className="font-medium">
								Billing Email
							</Label>
							<Input
								type="email"
								id="billing-email"
								name="billing-email"
								defaultValue="billing@acme.com"
								className="mt-2"
							/>
						</div>
						<Divider />
						<div className="flex justify-end">
							<Button type="submit">Update billing contact</Button>
						</div>
					</form>
				</Card>

				{/* Danger Zone */}
				<Card className="border-red-200 dark:border-red-900/50">
					<div className="flex items-start gap-3">
						<div className="flex size-10 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30">
							<RiErrorWarningLine className="size-5 text-red-600 dark:text-red-400" />
						</div>
						<div>
							<h2 className="font-semibold text-gray-900 dark:text-gray-50">Danger Zone</h2>
							<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
								Irreversible and destructive actions.
							</p>
						</div>
					</div>
					<Divider />
					<div className="flex items-center justify-between">
						<div>
							<h3 className="font-medium text-gray-900 dark:text-gray-50">Delete Organization</h3>
							<p className="mt-1 text-sm text-gray-500">
								Permanently delete this organization and all its data. This action cannot be undone.
							</p>
						</div>
						<Dialog>
							<DialogTrigger asChild>
								<Button variant="destructive">Delete Organization</Button>
							</DialogTrigger>
							<DialogContent>
								<DialogHeader>
									<DialogTitle>Delete Organization</DialogTitle>
									<DialogDescription>
										This action cannot be undone. This will permanently delete the organization and
										remove all associated data.
									</DialogDescription>
								</DialogHeader>
								<div className="space-y-4">
									<div className="rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
										<p className="text-sm text-red-700 dark:text-red-300">
											All projects, team members, and data associated with this organization will be
											permanently deleted.
										</p>
									</div>
									<div>
										<Label htmlFor="confirm-delete" className="font-medium">
											Type "delete organization" to confirm
										</Label>
										<Input
											type="text"
											id="confirm-delete"
											placeholder="delete organization"
											className="mt-2"
											value={deleteConfirm}
											onChange={(e) => setDeleteConfirm(e.target.value)}
										/>
									</div>
								</div>
								<DialogFooter>
									<DialogClose asChild>
										<Button variant="secondary">Cancel</Button>
									</DialogClose>
									<Button variant="destructive" disabled={deleteConfirm !== "delete organization"}>
										Delete Organization
									</Button>
								</DialogFooter>
							</DialogContent>
						</Dialog>
					</div>
				</Card>
			</div>
		</div>
	)
}
