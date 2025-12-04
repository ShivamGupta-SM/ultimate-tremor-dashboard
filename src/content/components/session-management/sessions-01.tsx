// Tremor Session Management [v1.0.0]
// Active sessions list with device info

"use client"

import {
	RiComputerLine,
	RiDeleteBinLine,
	RiGlobalLine,
	RiSmartphoneLine,
	RiTabletLine,
} from "@remixicon/react"

import { Badge } from "@/components/Badge"
import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { Divider } from "@/components/Divider"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeaderCell,
	TableRoot,
	TableRow,
} from "@/components/Table"

const sessions = [
	{
		id: 1,
		device: "MacBook Pro",
		deviceType: "desktop",
		browser: "Chrome 120",
		os: "macOS Sonoma",
		ip: "192.168.1.1",
		location: "San Francisco, CA, USA",
		lastActive: "Active now",
		isCurrent: true,
	},
	{
		id: 2,
		device: "iPhone 15 Pro",
		deviceType: "mobile",
		browser: "Safari",
		os: "iOS 17.2",
		ip: "192.168.1.42",
		location: "San Francisco, CA, USA",
		lastActive: "2 hours ago",
		isCurrent: false,
	},
	{
		id: 3,
		device: "iPad Pro",
		deviceType: "tablet",
		browser: "Safari",
		os: "iPadOS 17.2",
		ip: "10.0.0.15",
		location: "Los Angeles, CA, USA",
		lastActive: "1 day ago",
		isCurrent: false,
	},
	{
		id: 4,
		device: "Windows Desktop",
		deviceType: "desktop",
		browser: "Firefox 121",
		os: "Windows 11",
		ip: "203.0.113.50",
		location: "New York, NY, USA",
		lastActive: "3 days ago",
		isCurrent: false,
	},
]

const getDeviceIcon = (type: string) => {
	switch (type) {
		case "mobile":
			return RiSmartphoneLine
		case "tablet":
			return RiTabletLine
		default:
			return RiComputerLine
	}
}

export default function Sessions01() {
	return (
		<div className="obfuscate">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-lg font-bold text-gray-900 dark:text-gray-50">Active Sessions</h1>
					<p className="mt-2 text-sm/6 text-gray-500 dark:text-gray-500">
						Manage devices where you're currently logged in. If you see an unfamiliar device, you
						can sign it out.
					</p>
				</div>
				<Button variant="destructive">Sign out all other devices</Button>
			</div>

			<Card className="mt-8">
				<TableRoot>
					<Table>
						<TableHead>
							<TableRow>
								<TableHeaderCell>Device</TableHeaderCell>
								<TableHeaderCell>Location</TableHeaderCell>
								<TableHeaderCell>Last Active</TableHeaderCell>
								<TableHeaderCell>Actions</TableHeaderCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{sessions.map((session) => {
								const DeviceIcon = getDeviceIcon(session.deviceType)
								return (
									<TableRow key={session.id}>
										<TableCell>
											<div className="flex items-center gap-3">
												<div className="flex size-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
													<DeviceIcon className="size-5 text-gray-600 dark:text-gray-400" />
												</div>
												<div>
													<div className="flex items-center gap-2">
														<p className="font-medium text-gray-900 dark:text-gray-50">
															{session.device}
														</p>
														{session.isCurrent && (
															<Badge variant="success" className="rounded-full">
																Current
															</Badge>
														)}
													</div>
													<p className="text-sm text-gray-500 dark:text-gray-500">
														{session.browser} · {session.os}
													</p>
												</div>
											</div>
										</TableCell>
										<TableCell>
											<div className="flex items-center gap-2">
												<RiGlobalLine className="size-4 text-gray-400" />
												<div>
													<p className="text-sm text-gray-900 dark:text-gray-50">
														{session.location}
													</p>
													<p className="text-xs text-gray-500 dark:text-gray-500">
														IP: {session.ip}
													</p>
												</div>
											</div>
										</TableCell>
										<TableCell>
											<span
												className={
													session.isCurrent
														? "text-green-600 dark:text-green-400"
														: "text-gray-500 dark:text-gray-500"
												}
											>
												{session.lastActive}
											</span>
										</TableCell>
										<TableCell>
											{!session.isCurrent && (
												<Button variant="ghost" size="sm">
													<RiDeleteBinLine className="size-4 text-gray-500 hover:text-red-500" />
												</Button>
											)}
										</TableCell>
									</TableRow>
								)
							})}
						</TableBody>
					</Table>
				</TableRoot>
			</Card>

			{/* Security Notice */}
			<Card className="mt-6 bg-amber-50 dark:bg-amber-900/20">
				<div className="flex gap-3">
					<div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/50">
						<span className="text-lg">⚠️</span>
					</div>
					<div>
						<h3 className="font-semibold text-amber-800 dark:text-amber-200">
							Security Recommendation
						</h3>
						<p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
							If you notice any suspicious activity or don't recognize a device, immediately sign it
							out and change your password. Enable two-factor authentication for additional
							security.
						</p>
					</div>
				</div>
			</Card>
		</div>
	)
}
