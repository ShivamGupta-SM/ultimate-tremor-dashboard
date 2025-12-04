// Tremor Team Members Management [v1.0.0]
// Team members list with invite and role management

"use client"

import {
	RiAddLine,
	RiDeleteBinLine,
	RiMailLine,
	RiMore2Fill,
	RiShieldUserLine,
	RiUserLine,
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
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/DropdownMenu"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/Select"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeaderCell,
	TableRoot,
	TableRow,
} from "@/components/Table"

const teamMembers = [
	{
		id: 1,
		name: "John Doe",
		email: "john@company.com",
		role: "Owner",
		avatar:
			"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
		joinedAt: "Dec 1, 2024",
		status: "active",
	},
	{
		id: 2,
		name: "Jane Smith",
		email: "jane@company.com",
		role: "Admin",
		avatar:
			"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
		joinedAt: "Nov 15, 2024",
		status: "active",
	},
	{
		id: 3,
		name: "Mike Johnson",
		email: "mike@company.com",
		role: "Member",
		avatar:
			"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
		joinedAt: "Oct 20, 2024",
		status: "active",
	},
	{
		id: 4,
		name: "Sarah Williams",
		email: "sarah@company.com",
		role: "Member",
		avatar: null,
		joinedAt: "Oct 10, 2024",
		status: "pending",
	},
]

const roleColors: Record<string, "default" | "success" | "warning" | "error" | "neutral"> = {
	Owner: "default",
	Admin: "warning",
	Member: "neutral",
}

export default function TeamMembers01() {
	const [inviteEmail, setInviteEmail] = React.useState("")
	const [inviteRole, setInviteRole] = React.useState("member")

	return (
		<div className="obfuscate">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">Team Members</h1>
					<p className="mt-2 text-sm/6 text-gray-500 dark:text-gray-500">
						Manage your team members and their roles. Invite new members to collaborate on your
						projects.
					</p>
				</div>
				<Dialog>
					<DialogTrigger asChild>
						<Button>
							<RiAddLine className="mr-1.5 size-4" />
							Invite Member
						</Button>
					</DialogTrigger>
					<DialogContent>
						<DialogHeader>
							<DialogTitle>Invite Team Member</DialogTitle>
							<DialogDescription>
								Send an invitation to add a new member to your team.
							</DialogDescription>
						</DialogHeader>
						<div className="space-y-4">
							<div>
								<Label htmlFor="invite-email" className="font-medium">
									Email Address
								</Label>
								<Input
									type="email"
									id="invite-email"
									placeholder="colleague@company.com"
									className="mt-2"
									value={inviteEmail}
									onChange={(e) => setInviteEmail(e.target.value)}
								/>
							</div>
							<div>
								<Label htmlFor="invite-role" className="font-medium">
									Role
								</Label>
								<Select value={inviteRole} onValueChange={setInviteRole}>
									<SelectTrigger className="mt-2">
										<SelectValue placeholder="Select role" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="admin">Admin</SelectItem>
										<SelectItem value="member">Member</SelectItem>
									</SelectContent>
								</Select>
								<p className="mt-1 text-xs text-gray-500">
									Admins can manage team settings and members
								</p>
							</div>
						</div>
						<DialogFooter>
							<DialogClose asChild>
								<Button variant="secondary">Cancel</Button>
							</DialogClose>
							<Button>
								<RiMailLine className="mr-1.5 size-4" />
								Send Invitation
							</Button>
						</DialogFooter>
					</DialogContent>
				</Dialog>
			</div>

			<Card className="mt-8">
				<TableRoot>
					<Table>
						<TableHead>
							<TableRow>
								<TableHeaderCell>Member</TableHeaderCell>
								<TableHeaderCell>Role</TableHeaderCell>
								<TableHeaderCell>Joined</TableHeaderCell>
								<TableHeaderCell>Status</TableHeaderCell>
								<TableHeaderCell>Actions</TableHeaderCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{teamMembers.map((member) => (
								<TableRow key={member.id}>
									<TableCell>
										<div className="flex items-center gap-3">
											{member.avatar ? (
												<img
													src={member.avatar}
													alt={member.name}
													className="size-10 rounded-full object-cover"
												/>
											) : (
												<div className="flex size-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
													<RiUserLine className="size-5 text-gray-500" />
												</div>
											)}
											<div>
												<p className="font-medium text-gray-900 dark:text-gray-50">{member.name}</p>
												<p className="text-sm text-gray-500">{member.email}</p>
											</div>
										</div>
									</TableCell>
									<TableCell>
										<Badge
											variant={roleColors[member.role] || "neutral"}
											className="rounded-full capitalize"
										>
											{member.role}
										</Badge>
									</TableCell>
									<TableCell className="text-gray-500">{member.joinedAt}</TableCell>
									<TableCell>
										<Badge
											variant={member.status === "active" ? "success" : "warning"}
											className="rounded-full capitalize"
										>
											{member.status}
										</Badge>
									</TableCell>
									<TableCell>
										<DropdownMenu>
											<DropdownMenuTrigger asChild>
												<Button variant="ghost" size="sm">
													<RiMore2Fill className="size-4 text-gray-500" />
												</Button>
											</DropdownMenuTrigger>
											<DropdownMenuContent align="end">
												<DropdownMenuItem>
													<RiShieldUserLine className="mr-2 size-4" />
													Change Role
												</DropdownMenuItem>
												<DropdownMenuItem className="text-red-600">
													<RiDeleteBinLine className="mr-2 size-4" />
													Remove Member
												</DropdownMenuItem>
											</DropdownMenuContent>
										</DropdownMenu>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableRoot>
			</Card>

			{/* Pending Invitations */}
			<Card className="mt-6">
				<h3 className="font-semibold text-gray-900 dark:text-gray-50">Pending Invitations</h3>
				<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
					Invitations that have been sent but not yet accepted.
				</p>
				<Divider />
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-3">
							<div className="flex size-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
								<RiMailLine className="size-5 text-gray-500" />
							</div>
							<div>
								<p className="font-medium text-gray-900 dark:text-gray-50">alex@company.com</p>
								<p className="text-sm text-gray-500">Invited 2 days ago • Member</p>
							</div>
						</div>
						<div className="flex gap-2">
							<Button variant="secondary" size="sm">
								Resend
							</Button>
							<Button variant="ghost" size="sm">
								<RiDeleteBinLine className="size-4 text-gray-500 hover:text-red-500" />
							</Button>
						</div>
					</div>
				</div>
			</Card>
		</div>
	)
}
