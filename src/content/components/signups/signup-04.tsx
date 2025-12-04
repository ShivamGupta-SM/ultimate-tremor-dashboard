// Tremor Sign Up [v1.0.0]
// Card-based sign up with organization/workspace creation

"use client"

import { RiDonutChartFill } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Card } from "@/components/Card"
import { Checkbox } from "@/components/Checkbox"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function SignUp04() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-md">
					<RiDonutChartFill
						className="mx-auto size-10 text-gray-900 dark:text-gray-50"
						aria-hidden={true}
					/>
					<h3 className="mt-6 text-center text-lg font-bold text-gray-900 dark:text-gray-50">
						Create your workspace
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						Set up your team workspace to get started
					</p>
				</div>
				<Card className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
					<form action="#" method="post" className="space-y-4">
						<div>
							<Label htmlFor="workspace-name" className="font-medium">
								Workspace name
							</Label>
							<Input
								type="text"
								id="workspace-name"
								name="workspace-name"
								placeholder="My Company"
								className="mt-2"
								required
							/>
						</div>
						<div>
							<Label htmlFor="name" className="font-medium">
								Your name
							</Label>
							<Input
								type="text"
								id="name"
								name="name"
								autoComplete="name"
								placeholder="John Doe"
								className="mt-2"
								required
							/>
						</div>
						<div>
							<Label htmlFor="email" className="font-medium">
								Work email
							</Label>
							<Input
								type="email"
								id="email"
								name="email"
								autoComplete="email"
								placeholder="john@company.com"
								className="mt-2"
								required
							/>
						</div>
						<div>
							<Label htmlFor="password" className="font-medium">
								Password
							</Label>
							<Input
								type="password"
								id="password"
								name="password"
								autoComplete="new-password"
								placeholder="Password"
								className="mt-2"
								required
							/>
						</div>
						<div>
							<Label htmlFor="confirm-password" className="font-medium">
								Confirm password
							</Label>
							<Input
								type="password"
								id="confirm-password"
								name="confirm-password"
								autoComplete="new-password"
								placeholder="Confirm password"
								className="mt-2"
								required
							/>
						</div>
						<div className="flex items-start">
							<div className="flex h-6 items-center">
								<Checkbox id="terms" name="terms" required />
							</div>
							<Label htmlFor="terms" className="ml-3 leading-6 text-gray-500 dark:text-gray-500">
								I agree to the{" "}
								<a
									href="#"
									className="text-blue-500 hover:text-blue-600 dark:text-blue-500 hover:dark:text-blue-600"
								>
									Terms of Service
								</a>{" "}
								and{" "}
								<a
									href="#"
									className="text-blue-500 hover:text-blue-600 dark:text-blue-500 hover:dark:text-blue-600"
								>
									Privacy Policy
								</a>
							</Label>
						</div>
						<Button type="submit" className="w-full">
							Create workspace
						</Button>
					</form>
				</Card>
				<p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-500">
					Already have a workspace?{" "}
					<a
						href="#"
						className="font-medium text-blue-500 hover:text-blue-600 dark:text-blue-500 hover:dark:text-blue-600"
					>
						Sign in
					</a>
				</p>
			</div>
		</div>
	)
}
