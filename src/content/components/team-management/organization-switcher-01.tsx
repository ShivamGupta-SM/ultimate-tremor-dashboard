// Tremor Organization Switcher [v1.0.0]
// Dropdown component for switching between organizations

"use client"

import {
	RiAddLine,
	RiBuilding2Line,
	RiCheckLine,
	RiExpandUpDownLine,
	RiSettings3Line,
} from "@remixicon/react"
import Link from "next/link"
import React from "react"

import { Button } from "@/components/Button"
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/Dialog"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/Dropdown"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"
import { cx, focusInput } from "@/lib/utils"

const organizations = [
	{
		id: "1",
		name: "Acme Corporation",
		slug: "acme-corp",
		logo: null,
		role: "Owner",
		color: "bg-blue-600 dark:bg-blue-500",
	},
	{
		id: "2",
		name: "Startup Inc",
		slug: "startup-inc",
		logo: null,
		role: "Admin",
		color: "bg-emerald-600 dark:bg-emerald-500",
	},
	{
		id: "3",
		name: "Tech Solutions",
		slug: "tech-solutions",
		logo: null,
		role: "Member",
		color: "bg-purple-600 dark:bg-purple-500",
	},
]

function getInitials(name: string): string {
	return name
		.split(" ")
		.map((word) => word[0])
		.join("")
		.toUpperCase()
		.slice(0, 2)
}

export default function OrganizationSwitcher01() {
	const [dropdownOpen, setDropdownOpen] = React.useState(false)
	const [createDialogOpen, setCreateDialogOpen] = React.useState(false)
	const [activeOrgId, setActiveOrgId] = React.useState("1")
	const [newOrgName, setNewOrgName] = React.useState("")
	const [newOrgSlug, setNewOrgSlug] = React.useState("")

	const activeOrg = organizations.find((org) => org.id === activeOrgId)

	// Auto-generate slug from name
	React.useEffect(() => {
		setNewOrgSlug(
			newOrgName
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, "-")
				.replace(/^-|-$/g, "")
		)
	}, [newOrgName])

	const handleSwitchOrg = (orgId: string) => {
		setActiveOrgId(orgId)
		setDropdownOpen(false)
	}

	const handleCreateOrg = () => {
		setCreateDialogOpen(true)
		setDropdownOpen(false)
	}

	return (
		<div className="obfuscate">
			<DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen} modal={false}>
				<DropdownMenuTrigger asChild>
					<button
						className={cx(
							"flex w-full items-center gap-x-2.5 rounded-md border border-gray-300 bg-white p-2 text-sm shadow-sm transition-all hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-900",
							focusInput
						)}
					>
						{activeOrg?.logo ? (
							<img
								src={activeOrg.logo}
								alt={activeOrg.name}
								className="size-8 rounded object-cover"
							/>
						) : (
							<span
								className={cx(
									activeOrg?.color || "bg-gray-600",
									"flex aspect-square size-8 items-center justify-center rounded p-2 text-xs font-medium text-white"
								)}
								aria-hidden="true"
							>
								{activeOrg ? getInitials(activeOrg.name) : "?"}
							</span>
						)}
						<div className="flex w-full items-center justify-between gap-x-4 truncate">
							<div className="truncate text-left">
								<p className="truncate whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-50">
									{activeOrg?.name || "Select Organization"}
								</p>
								<p className="whitespace-nowrap text-xs text-gray-700 dark:text-gray-300">
									{activeOrg?.role || ""}
								</p>
							</div>
							<RiExpandUpDownLine className="size-5 shrink-0 text-gray-500" aria-hidden="true" />
						</div>
					</button>
				</DropdownMenuTrigger>
				<DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width] min-w-64">
					<DropdownMenuGroup>
						<DropdownMenuLabel>Organizations ({organizations.length})</DropdownMenuLabel>
						{organizations.map((org) => (
							<DropdownMenuItem
								key={org.id}
								onClick={() => handleSwitchOrg(org.id)}
								className="cursor-pointer"
							>
								<div className="flex w-full items-center gap-x-2.5">
									{org.logo ? (
										<img src={org.logo} alt={org.name} className="size-8 rounded object-cover" />
									) : (
										<span
											className={cx(
												org.color,
												"flex aspect-square size-8 items-center justify-center rounded p-2 text-xs font-medium text-white"
											)}
											aria-hidden="true"
										>
											{getInitials(org.name)}
										</span>
									)}
									<div className="flex-1">
										<p className="text-sm font-medium text-gray-900 dark:text-gray-50">
											{org.name}
										</p>
										<p className="text-xs text-gray-500 dark:text-gray-400">{org.role}</p>
									</div>
									{org.id === activeOrgId && (
										<RiCheckLine className="size-4 text-blue-600 dark:text-blue-400" />
									)}
								</div>
							</DropdownMenuItem>
						))}
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
					<DropdownMenuGroup>
						<Link href="/organization">
							<DropdownMenuItem className="cursor-pointer">
								<RiBuilding2Line className="size-4" />
								Manage Organizations
							</DropdownMenuItem>
						</Link>
						{activeOrg && (
							<Link href="/organization/settings">
								<DropdownMenuItem className="cursor-pointer">
									<RiSettings3Line className="size-4" />
									Organization Settings
								</DropdownMenuItem>
							</Link>
						)}
					</DropdownMenuGroup>
					<DropdownMenuSeparator />
					<DropdownMenuItem onClick={handleCreateOrg} className="cursor-pointer">
						<RiAddLine className="size-4" />
						Create Organization
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			{/* Create Organization Dialog */}
			<Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Create Organization</DialogTitle>
						<DialogDescription>
							Create a new organization to collaborate with your team.
						</DialogDescription>
					</DialogHeader>
					<div className="space-y-4">
						<div>
							<Label htmlFor="org-name" className="font-medium">
								Organization Name
							</Label>
							<Input
								type="text"
								id="org-name"
								placeholder="My Organization"
								className="mt-2"
								value={newOrgName}
								onChange={(e) => setNewOrgName(e.target.value)}
							/>
						</div>
						<div>
							<Label htmlFor="org-slug" className="font-medium">
								Organization Slug
							</Label>
							<Input
								type="text"
								id="org-slug"
								placeholder="my-organization"
								className="mt-2"
								value={newOrgSlug}
								onChange={(e) => setNewOrgSlug(e.target.value)}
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
						<Button disabled={!newOrgName}>Create Organization</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</div>
	)
}
