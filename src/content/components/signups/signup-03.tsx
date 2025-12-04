// Tremor Sign Up [v1.0.0]
// Split layout sign up with branding panel

"use client"

import { RiGithubFill, RiGoogleFill } from "@remixicon/react"

import { Button } from "@/components/Button"
import { Divider } from "@/components/Divider"
import { Input } from "@/components/Input"
import { Label } from "@/components/Label"

export default function SignUp03() {
	return (
		<div className="obfuscate">
			<div className="flex min-h-screen w-full">
				<main className="flex-1">
					<div className="flex h-full flex-col items-center justify-center">
						<div className="w-full px-4 sm:max-w-sm sm:px-0">
							<div className="space-y-1">
								<h2 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
									Create your account
								</h2>
								<p className="text-sm text-gray-700 dark:text-gray-400">
									Already have an account?{" "}
									<a
										href="#"
										className="font-medium text-blue-500 hover:text-blue-600 dark:text-blue-500 hover:dark:text-blue-600"
									>
										Sign in
									</a>
								</p>
							</div>
							<div className="mt-8 flex w-full gap-4">
								<Button variant="secondary" className="w-full">
									<span className="inline-flex items-center gap-2">
										<RiGithubFill className="size-5 shrink-0" aria-hidden={true} />
										GitHub
									</span>
								</Button>
								<Button className="w-full" variant="secondary">
									<span className="inline-flex items-center gap-2">
										<RiGoogleFill className="size-4" aria-hidden={true} />
										Google
									</span>
								</Button>
							</div>
							<Divider>or</Divider>
							<form onSubmit={(e) => e.preventDefault()}>
								<div className="space-y-4">
									<div className="space-y-2">
										<Label
											htmlFor="name"
											className="text-sm font-medium text-gray-900 dark:text-gray-50"
										>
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
									<div className="space-y-2">
										<Label
											htmlFor="email"
											className="text-sm font-medium text-gray-900 dark:text-gray-50"
										>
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
									<div className="space-y-2">
										<Label
											htmlFor="password"
											className="text-sm font-medium text-gray-900 dark:text-gray-50"
										>
											Password
										</Label>
										<Input
											type="password"
											id="password"
											name="password"
											autoComplete="new-password"
											placeholder="Create a strong password"
											className="mt-2"
											required
										/>
										<p className="text-xs text-gray-500">
											Must be at least 8 characters with 1 uppercase and 1 number
										</p>
									</div>
								</div>
								<Button className="mt-6 w-full" type="submit">
									Create account
								</Button>
							</form>
							<div className="mt-4">
								<p className="text-xs text-gray-700">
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
								</p>
							</div>
						</div>
					</div>
				</main>
				<aside className="hidden flex-1 overflow-hidden p-6 lg:flex" aria-label="Product showcase">
					<div className="flex h-full w-full items-center justify-center rounded-lg bg-linear-to-br from-blue-400 to-blue-600 p-16 dark:from-blue-600 dark:to-blue-500 xl:p-24">
						<div>
							<h2 className="max-w-lg text-2xl font-semibold leading-9 text-white dark:text-white">
								Join thousands of teams already using our platform
							</h2>
							<p className="mt-4 text-white dark:text-white">
								Start your free trial today. No credit card required.
							</p>
							<div className="mt-14 rounded-xl bg-white/10 p-1.5 ring-1 ring-white/20">
								<img
									alt="Dashboard screenshot showing data visualization and analytics interface"
									src="https://blocks.tremor.so/_next/image?url=%2Fhome%2Fdashboard.webp&w=3840&q=75"
									width={2432}
									height={1442}
									className="rounded-md shadow-2xl shadow-black/50 ring-1 ring-gray-900/5"
								/>
							</div>
						</div>
					</div>
				</aside>
			</div>
		</div>
	)
}
