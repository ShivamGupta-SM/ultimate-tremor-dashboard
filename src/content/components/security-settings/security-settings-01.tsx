// Tremor Security Settings [v1.0.0]
// Security settings with password change, 2FA, and active sessions

"use client"

import {
	RiCheckLine,
	RiComputerLine,
	RiDeleteBinLine,
	RiShieldKeyholeLine,
	RiSmartphoneLine,
} from "@remixicon/react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { Divider } from "@/components/Divider"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"
import { Switch } from "@/components/Switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/Tabs"

const activeSessions = [
	{
		id: 1,
		device: "MacBook Pro",
		browser: "Chrome on macOS",
		location: "San Francisco, CA",
		lastActive: "Active now",
		isCurrent: true,
		icon: RiComputerLine,
	},
	{
		id: 2,
		device: "iPhone 15",
		browser: "Safari on iOS",
		location: "San Francisco, CA",
		lastActive: "2 hours ago",
		isCurrent: false,
		icon: RiSmartphoneLine,
	},
	{
		id: 3,
		device: "Windows PC",
		browser: "Firefox on Windows",
		location: "New York, NY",
		lastActive: "3 days ago",
		isCurrent: false,
		icon: RiComputerLine,
	},
]

export default function SecuritySettings01() {
	return (
		<div className="obfuscate">
			<h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">Security Settings</h1>
			<p className="mt-2 text-sm/6 text-gray-500 dark:text-gray-500">
				Manage your security preferences and active sessions.
			</p>
			<Tabs defaultValue="password" className="mt-8">
				<TabsList variant="line">
					<TabsTrigger value="password">Password</TabsTrigger>
					<TabsTrigger value="two-factor">Two-Factor Auth</TabsTrigger>
					<TabsTrigger value="sessions">Active Sessions</TabsTrigger>
				</TabsList>

				{/* Password Tab */}
				<TabsContent value="password" className="mt-8">
					<Card className="max-w-2xl">
						<h2 className="font-semibold text-gray-900 dark:text-gray-50">Change Password</h2>
						<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
							Update your password to keep your account secure.
						</p>
						<form action="#" method="post" className="mt-6 space-y-4">
							<div>
								<Label htmlFor="current-password" className="font-medium">
									Current password
								</Label>
								<Input
									type="password"
									id="current-password"
									name="current-password"
									placeholder="Enter current password"
									className="mt-2"
									required
								/>
							</div>
							<div>
								<Label htmlFor="new-password" className="font-medium">
									New password
								</Label>
								<Input
									type="password"
									id="new-password"
									name="new-password"
									placeholder="Enter new password"
									className="mt-2"
									required
								/>
								<p className="mt-1 text-xs text-gray-500">
									Must be at least 8 characters with uppercase, lowercase, and numbers.
								</p>
							</div>
							<div>
								<Label htmlFor="confirm-password" className="font-medium">
									Confirm new password
								</Label>
								<Input
									type="password"
									id="confirm-password"
									name="confirm-password"
									placeholder="Confirm new password"
									className="mt-2"
									required
								/>
							</div>
							<Divider />
							<div className="flex justify-end">
								<Button type="submit">Update password</Button>
							</div>
						</form>
					</Card>
				</TabsContent>

				{/* Two-Factor Auth Tab */}
				<TabsContent value="two-factor" className="mt-8 space-y-6">
					<Card className="max-w-2xl">
						<div className="flex items-start justify-between">
							<div className="flex items-start gap-4">
								<div className="flex size-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
									<RiShieldKeyholeLine className="size-5 text-blue-600 dark:text-blue-400" />
								</div>
								<div>
									<h2 className="font-semibold text-gray-900 dark:text-gray-50">
										Two-Factor Authentication
									</h2>
									<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
										Add an extra layer of security to your account.
									</p>
								</div>
							</div>
							<div className="flex items-center gap-3">
								<span className="inline-flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
									<RiCheckLine className="size-4" />
									Enabled
								</span>
								<Switch id="2fa" name="2fa" defaultChecked />
							</div>
						</div>
						<Divider />
						<div className="space-y-4">
							<div className="flex items-center justify-between">
								<div>
									<p className="font-medium text-gray-900 dark:text-gray-50">Authenticator App</p>
									<p className="text-sm text-gray-500 dark:text-gray-500">
										Use an authenticator app like Google Authenticator or Authy
									</p>
								</div>
								<Button variant="secondary" size="sm">
									Configure
								</Button>
							</div>
							<div className="flex items-center justify-between">
								<div>
									<p className="font-medium text-gray-900 dark:text-gray-50">Backup Codes</p>
									<p className="text-sm text-gray-500 dark:text-gray-500">
										Generate backup codes for account recovery
									</p>
								</div>
								<Button variant="secondary" size="sm">
									View codes
								</Button>
							</div>
						</div>
					</Card>
				</TabsContent>

				{/* Active Sessions Tab */}
				<TabsContent value="sessions" className="mt-8">
					<Card className="max-w-3xl">
						<div className="flex items-center justify-between">
							<div>
								<h2 className="font-semibold text-gray-900 dark:text-gray-50">Active Sessions</h2>
								<p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
									Manage devices where you're currently logged in.
								</p>
							</div>
							<Button variant="secondary" size="sm">
								Sign out all devices
							</Button>
						</div>
						<Divider />
						<div className="space-y-4">
							{activeSessions.map((session) => (
								<div
									key={session.id}
									className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-800"
								>
									<div className="flex items-center gap-4">
										<div className="flex size-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
											<session.icon className="size-5 text-gray-600 dark:text-gray-400" />
										</div>
										<div>
											<p className="font-medium text-gray-900 dark:text-gray-50">
												{session.device}
												{session.isCurrent && (
													<span className="ml-2 inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
														Current
													</span>
												)}
											</p>
											<p className="text-sm text-gray-500 dark:text-gray-500">
												{session.browser} · {session.location}
											</p>
											<p className="text-xs text-gray-400 dark:text-gray-600">
												{session.lastActive}
											</p>
										</div>
									</div>
									{!session.isCurrent && (
										<Button variant="ghost" size="sm">
											<RiDeleteBinLine className="size-4 text-gray-500" />
										</Button>
									)}
								</div>
							))}
						</div>
					</Card>
				</TabsContent>
			</Tabs>
		</div>
	)
}
