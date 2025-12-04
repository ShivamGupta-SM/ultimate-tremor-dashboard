// Tremor Account Settings [v1.0.0]
// Compact account settings in card grid layout

"use client"

import { RiEditLine, RiImageEditLine, RiUserLine } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function AccountSettings02() {
	return (
		<div className="obfuscate">
			<h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">Profile Settings</h1>
			<p className="mt-2 text-sm/6 text-gray-500 dark:text-gray-500">
				Manage your account information and preferences.
			</p>

			<div className="mt-8 grid gap-6 lg:grid-cols-2">
				{/* Avatar Card */}
				<Card>
					<div className="flex items-center gap-4">
						<div className="relative">
							<div className="size-16 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
								<img
									src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&h=160&fit=crop&crop=face"
									alt="Profile"
									className="size-full object-cover"
								/>
							</div>
						</div>
						<div className="flex-1">
							<h3 className="font-semibold text-gray-900 dark:text-gray-50">Profile Photo</h3>
							<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">PNG, JPG up to 2MB</p>
						</div>
						<Button variant="secondary" size="sm">
							<RiImageEditLine className="mr-1.5 size-4" />
							Change
						</Button>
					</div>
				</Card>

				{/* Display Name Card */}
				<Card>
					<div className="flex items-center justify-between">
						<div>
							<h3 className="font-semibold text-gray-900 dark:text-gray-50">Display Name</h3>
							<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">John Doe</p>
						</div>
						<Button variant="secondary" size="sm">
							<RiEditLine className="mr-1.5 size-4" />
							Edit
						</Button>
					</div>
				</Card>

				{/* Username Card */}
				<Card>
					<div className="flex items-center justify-between">
						<div>
							<h3 className="font-semibold text-gray-900 dark:text-gray-50">Username</h3>
							<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">@johndoe</p>
						</div>
						<Button variant="secondary" size="sm">
							<RiEditLine className="mr-1.5 size-4" />
							Edit
						</Button>
					</div>
				</Card>

				{/* Email Card */}
				<Card>
					<div className="flex items-center justify-between">
						<div>
							<h3 className="font-semibold text-gray-900 dark:text-gray-50">Email</h3>
							<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
								john@company.com
								<span className="ml-2 inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
									Verified
								</span>
							</p>
						</div>
						<Button variant="secondary" size="sm">
							<RiEditLine className="mr-1.5 size-4" />
							Edit
						</Button>
					</div>
				</Card>
			</div>

			{/* Bio Section */}
			<Card className="mt-6">
				<h3 className="font-semibold text-gray-900 dark:text-gray-50">Bio</h3>
				<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
					Tell others a little about yourself.
				</p>
				<form action="#" method="post" className="mt-4">
					<Label htmlFor="bio" className="sr-only">
						Bio
					</Label>
					<textarea
						id="bio"
						name="bio"
						rows={4}
						className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-50 dark:focus:border-blue-500"
						placeholder="Write a short bio about yourself..."
						defaultValue="Product designer passionate about creating delightful user experiences."
					/>
					<div className="mt-4 flex justify-end">
						<Button type="submit">Save bio</Button>
					</div>
				</form>
			</Card>

			{/* Delete Account */}
			<Card className="mt-6 border-red-200 dark:border-red-900/50">
				<div className="flex items-start justify-between">
					<div>
						<h3 className="font-semibold text-red-600 dark:text-red-400">Delete Account</h3>
						<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
							Permanently delete your account and all associated data. This action cannot be undone.
						</p>
					</div>
					<Button variant="destructive">Delete account</Button>
				</div>
			</Card>
		</div>
	)
}
