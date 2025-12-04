// Tremor Sign Up [v1.0.0]
// Simple sign up form with email, password, and confirm password

"use client"

import { RiGoogleFill } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Divider } from "@/components/Divider"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function SignUp01() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen flex-1 flex-col justify-center px-4 lg:px-6">
				<div className="sm:mx-auto sm:w-full sm:max-w-sm">
					<h3 className="text-center text-lg font-semibold text-gray-900 dark:text-gray-50">
						Create your account
					</h3>
					<p className="mt-2 text-center text-sm text-gray-500 dark:text-gray-500">
						Start your 30-day free trial. No credit card required.
					</p>
					<form action="#" method="post" className="mt-6 space-y-4">
						<div>
							<Label htmlFor="name" className="font-medium">
								Full name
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
								Email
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
						<Button type="submit" className="mt-4 w-full">
							Create account
						</Button>
					</form>
					<Divider>or with</Divider>
					<Button asChild variant="secondary" className="w-full">
						<a href="#" className="inline-flex items-center gap-2">
							<RiGoogleFill className="size-5" aria-hidden={true} />
							Sign up with Google
						</a>
					</Button>
					<p className="mt-4 text-xs text-gray-500 dark:text-gray-500">
						By signing up, you agree to our{" "}
						<a href="#" className="underline underline-offset-4">
							terms of service
						</a>{" "}
						and{" "}
						<a href="#" className="underline underline-offset-4">
							privacy policy
						</a>
						.
					</p>
					<p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-500">
						Already have an account?{" "}
						<a
							href="#"
							className="font-medium text-blue-500 hover:text-blue-600 dark:text-blue-500 dark:hover:text-blue-600"
						>
							Sign in
						</a>
					</p>
				</div>
			</div>
		</div>
	)
}
