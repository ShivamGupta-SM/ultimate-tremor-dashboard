// Tremor Sign Up [v1.0.0]
// Sign up with company branding, social auth, and card layout

"use client"

import { RiDonutChartFill, RiGithubFill, RiGoogleFill } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Checkbox } from "@/components/Checkbox"
import { Divider } from "@/components/Divider"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function SignUp02() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-md">
					<div className="flex items-center space-x-2.5">
						<RiDonutChartFill
							className="size-7 text-gray-900 dark:text-gray-50"
							aria-hidden={true}
						/>
						<p className="font-medium text-gray-900 dark:text-gray-50">Company</p>
					</div>
					<h3 className="mt-6 text-lg font-semibold text-gray-900 dark:text-gray-50">
						Create a new account
					</h3>
					<p className="mt-2 text-sm text-gray-500 dark:text-gray-500">
						Already have an account?{" "}
						<a
							href="#"
							className="font-medium text-blue-500 hover:text-blue-600 dark:text-blue-500 hover:dark:text-blue-600"
						>
							Sign in
						</a>
					</p>
					<div className="mt-8 sm:flex sm:items-center sm:space-x-2">
						<Button asChild variant="secondary" className="w-full">
							<a href="#" className="inline-flex items-center gap-2">
								<RiGithubFill className="size-5 shrink-0" aria-hidden={true} />
								GitHub
							</a>
						</Button>
						<Button asChild variant="secondary" className="mt-2 w-full sm:mt-0">
							<a href="#" className="inline-flex items-center gap-2">
								<RiGoogleFill className="size-4" aria-hidden={true} />
								Google
							</a>
						</Button>
					</div>
					<Divider>or</Divider>
					<form action="#" method="post" className="space-y-4">
						<div className="grid grid-cols-2 gap-4">
							<div>
								<Label htmlFor="first-name" className="font-medium">
									First name
								</Label>
								<Input
									type="text"
									id="first-name"
									name="first-name"
									autoComplete="given-name"
									placeholder="John"
									className="mt-2"
									required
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
									autoComplete="family-name"
									placeholder="Doe"
									className="mt-2"
									required
								/>
							</div>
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
								placeholder="Password (min. 8 characters)"
								className="mt-2"
								required
							/>
						</div>
						<div className="flex items-start">
							<div className="flex h-6 items-center">
								<Checkbox id="newsletter" name="newsletter" />
							</div>
							<Label
								htmlFor="newsletter"
								className="ml-3 leading-6 text-gray-500 dark:text-gray-500"
							>
								I want to receive product updates via email
							</Label>
						</div>
						<Button type="submit" className="w-full">
							Create account
						</Button>
					</form>
					<p className="mt-4 text-xs text-gray-500 dark:text-gray-500">
						By creating an account, you agree to our{" "}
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
						.
					</p>
				</div>
			</div>
		</div>
	)
}
