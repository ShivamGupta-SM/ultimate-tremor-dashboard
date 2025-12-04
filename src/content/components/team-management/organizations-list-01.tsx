// Tremor Organizations List [v1.0.0]
// List of organizations with create and switch capabilities

"use client"

import {
	RiAddLine,
	RiArrowRightLine,
	RiBuilding2Line,
	RiCheckLine,
	RiGroupLine,
	RiSettings3Line,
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

const organizations = [
	{
		id: 1,
		name: "Acme Corporation",
		slug: "acme-corp",
		logo: null,
		role: "Owner",
		members: 12,
		plan: "Pro",
		isCurrent: true,
	},
	{
		id: 2,
		name: "Startup Inc",
		slug: "startup-inc",
		logo: "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=80&h=80&fit=crop",
		role: "Admin",
		members: 5,
		plan: "Free",
		isCurrent: false,
	},
	{
		id: 3,
		name: "Tech Solutions",
		slug: "tech-solutions",
		logo: null,
		role: "Member",
		members: 24,
		plan: "Enterprise",
		isCurrent: false,
	},
]

const planColors: Record<string, "default" | "success" | "warning" | "error" | "neutral"> = {
	Free: "neutral",
	Pro: "default",
	Enterprise: "success",
}

export default function OrganizationsList01() {
	const [orgName, setOrgName] = React.useState("")
	const [orgSlug, setOrgSlug] = React.useState("")

	// Auto-generate slug from name
	React.useEffect(() => {
		setOrgSlug(
			orgName
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, "-")
				.replace(/^-|-$/g, "")
		)
	}, [orgName])

	return (
		<div className="obfuscate">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">Organizations</h1>
					<p className="mt-2 text-sm/6 text-gray-500 dark:text-gray-500">
						Manage your organizations and switch between workspaces.
					</p>
				</div>
				<Dialog>
					<DialogTrigger asChild>
						<Button>
							<RiAddLine className="mr-1.5 size-4" />
							Create Organization
						</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Create Organization</DialogTitle>
							<DialogDescription>
								Create a new organization to collaborate with your team.
							</DialogDescription>
						</DialogHeader>
						<div className="space-y-4">
							<div>
								<Label htmlFor="org-name-new" className="font-medium">
									Organization Name
								</Label>
								<Input
									type="text"
									id="org-name-new"
									placeholder="My Organization"
									className="mt-2"
									value={orgName}
									onChange={(e) => setOrgName(e.target.value)}
								/>
							</div>
							<div>
								<Label htmlFor="org-slug-new" className="font-medium">
									Organization Slug
								</Label>
								<Input
									type="text"
									id="org-slug-new"
									placeholder="my-organization"
									className="mt-2"
									value={orgSlug}
									onChange={(e) => setOrgSlug(e.target.value)}
								/>
								<p className="mt-1 text-xs text-gray-500">
									This will be used in URLs and cannot be changed easily.
								</p>
							</div>
						</div>
						<DialogFooter>
							<DialogClose asChild>
								<Button variant="secondary">Cancel</Button>
							</DialogClose>
							<Button disabled={!orgName}>Create Organization</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			<div className="mt-8 space-y-4">
				{organizations.map((org) => (
					<Card
						key={org.id}
						className={
							org.isCurrent ? "ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-900" : ""
						}
					>
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-4">
								{org.logo ? (
									<img src={org.logo} alt={org.name} className="size-12 rounded-lg object-cover" />
								) : (
									<div className="flex size-12 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
										<RiBuilding2Line className="size-6 text-gray-400" />
									</div>
								)}
								<div>
									<div className="flex items-center gap-2">
										<h3 className="font-semibold text-gray-900 dark:text-gray-50">{org.name}</h3>
										{org.isCurrent && (
											<Badge variant="success" className="rounded-full">
												<RiCheckLine className="mr-1 size-3" />
												Current
											</Badge>
										)}
									</div>
									<p className="text-sm text-gray-500">/{org.slug}</p>
								</div>
							</div>
							<div className="flex items-center gap-4">
								<div className="flex items-center gap-6 text-sm text-gray-500">
									<div className="flex items-center gap-1.5">
										<RiGroupLine className="size-4" />
										<span>{org.members} members</span>
									</div>
									<Badge variant={planColors[org.plan]} className="rounded-full">
										{org.plan}
									</Badge>
									<Badge variant="neutral" className="rounded-full capitalize">
										{org.role}
									</Badge>
								</div>
								<div className="flex gap-2">
									{!org.isCurrent && (
										<Button variant="secondary" size="sm">
											<RiArrowRightLine className="mr-1.5 size-4" />
											Switch
										</Button>
									)}
									{(org.role === "Owner" || org.role === "Admin") && (
										<Button variant="ghost" size="sm">
											<RiSettings3Line className="size-4 text-gray-500" />
										</Button>
									)}
								</div>
							</div>
						</div>
					</Card>
				))}
			</div>

			{/* Tips */}
			<Card className="mt-8 bg-gray-50 dark:bg-gray-800/50">
				<div className="flex items-start gap-3">
					<div className="flex size-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
						<RiBuilding2Line className="size-5 text-blue-600 dark:text-blue-400" />
					</div>
					<div>
						<h3 className="font-semibold text-gray-900 dark:text-gray-50">About Organizations</h3>
						<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
							Organizations let you collaborate with team members on projects. Each organization has
							its own settings, billing, and member management. You can be a member of multiple
							organizations and switch between them at any time.
						</p>
					</div>
				</div>
			</Card>
		</div>
	)
}
