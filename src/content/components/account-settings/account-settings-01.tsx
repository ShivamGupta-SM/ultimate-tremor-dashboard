// Tremor Account Settings [v1.0.0]
// Profile settings with avatar, name, and email

"use client"

import { RiCameraLine, RiDeleteBinLine } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { Divider } from "@/components/Divider"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/Tabs"

export default function AccountSettings01() {
	return (
		<div className="obfuscate">
			<h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">Account Settings</h1>
			<p className="mt-2 text-sm/6 text-gray-500 dark:text-gray-500">
				Manage your profile information and account preferences.
			</p>
			<Tabs defaultValue="profile" className="mt-8">
				<TabsList variant="line">
					<TabsTrigger value="profile">Profile</TabsTrigger>
					<TabsTrigger value="security">Security</TabsTrigger>
					<TabsTrigger value="notifications">Notifications</TabsTrigger>
				</TabsList>
				<TabsContent value="profile" className="mt-8 space-y-8">
					{/* Avatar Section */}
					<Card>
						<div className="flex items-start justify-between">
							<div>
								<h2 className="font-semibold text-gray-900 dark:text-gray-50">Profile Photo</h2>
								<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
									This will be displayed on your profile and in comments.
								</p>
							</div>
							<div className="relative">
								<div className="size-20 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
									<img
										src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&h=160&fit=crop&crop=face"
										alt="Profile"
										className="size-full object-cover"
									/>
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
								JPG, GIF or PNG. Max size 2MB.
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

					{/* Name Section */}
					<Card>
						<h2 className="font-semibold text-gray-900 dark:text-gray-50">Personal Information</h2>
						<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
							Update your personal details here.
						</p>
						<form action="#" method="post" className="mt-6 space-y-4">
							<div className="grid gap-4 sm:grid-cols-2">
								<div>
									<Label htmlFor="first-name" className="font-medium">
										First name
									</Label>
									<Input
										type="text"
										id="first-name"
										name="first-name"
										defaultValue="John"
										className="mt-2"
									/>
								</div>
								<div>
									<Label htmlFor="last-name" className="font-medium">
										Last name
									</Label>
									<Input
										type="text"
										id="last-name"
										name="last-name"
										defaultValue="Doe"
										className="mt-2"
									/>
								</div>
							</div>
							<div>
								<Label htmlFor="display-name" className="font-medium">
									Display name
								</Label>
								<Input
									type="text"
									id="display-name"
									name="display-name"
									defaultValue="johndoe"
									className="mt-2"
								/>
								<p className="mt-1 text-xs text-gray-500">This is your public display name.</p>
							</div>
							<Divider />
							<div className="flex justify-end">
								<Button type="submit">Save changes</Button>
							</div>
						</form>
					</Card>

					{/* Email Section */}
					<Card>
						<h2 className="font-semibold text-gray-900 dark:text-gray-50">Email Address</h2>
						<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
							Manage your email address and verification status.
						</p>
						<form action="#" method="post" className="mt-6 space-y-4">
							<div>
								<Label htmlFor="email" className="font-medium">
									Email
								</Label>
								<div className="mt-2 flex gap-2">
									<Input
										type="email"
										id="email"
										name="email"
										defaultValue="john@company.com"
										className="flex-1"
									/>
									<span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
										Verified
									</span>
								</div>
							</div>
							<Divider />
							<div className="flex justify-end">
								<Button type="submit">Update email</Button>
							</div>
						</form>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	)
}
