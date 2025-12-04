import { RiArrowLeftLine, RiContrast2Line, RiGoogleFill } from "@remixicon/react"
import Link from "next/link"

import { siteConfig } from "@/app/siteConfig"
import { Button } from "@/components/Button"

export default function LoginPage() {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center px-4 py-28 lg:px-6">
			{/* Back to home link */}
			<div className="absolute left-4 top-4 sm:left-8 sm:top-8">
				<Link
					href="/"
					className="inline-flex items-center gap-2 text-sm text-gray-600 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
				>
					<RiArrowLeftLine className="size-4" />
					Back to home
				</Link>
			</div>

			<div className="relative sm:mx-auto sm:w-full sm:max-w-sm">
				<div
					className="pointer-events-none absolute -top-[25%] left-1/2 -translate-x-1/2 select-none opacity-60 dark:opacity-90"
					aria-hidden="true"
					style={{
						maskImage: "radial-gradient(rgba(0, 0, 0, 1) 0%, transparent 80%)",
						WebkitMaskImage: "radial-gradient(rgba(0, 0, 0, 1) 0%, transparent 80%)",
					}}
				>
					<div className="flex flex-col gap-1">
						{Array.from({ length: 10 }, (_, index) => (
							<div key={`outer-${index}`}>
								<div className="flex gap-2">
									{Array.from({ length: 10 }, (_, index2) => (
										<div key={`inner-${index}-${index2}`}>
											<div className="size-7 rounded-md shadow shadow-indigo-500/40 ring-1 ring-black/5 dark:shadow-indigo-400/20 dark:ring-white/10" />
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
				<div className="relative mx-auto w-fit rounded-xl bg-gray-50 p-4 shadow-md shadow-black/10 ring-1 ring-black/10 dark:bg-gray-900 dark:ring-gray-800">
					<div className="absolute left-[9%] top-[9%] size-1 rounded-full bg-gray-100 shadow-inner dark:bg-gray-800" />
					<div className="absolute right-[9%] top-[9%] size-1 rounded-full bg-gray-100 shadow-inner dark:bg-gray-800" />
					<div className="absolute bottom-[9%] left-[9%] size-1 rounded-full bg-gray-100 shadow-inner dark:bg-gray-800" />
					<div className="absolute bottom-[9%] right-[9%] size-1 rounded-full bg-gray-100 shadow-inner dark:bg-gray-800" />
					<div className="w-fit rounded-lg bg-linear-to-b from-blue-400 to-blue-600 p-3 shadow-sm shadow-blue-500/50 ring-1 ring-inset ring-white/25">
						<RiContrast2Line className="size-8 text-white" aria-hidden="true" />
					</div>
				</div>
				<h2 className="mt-4 text-center text-xl font-semibold text-gray-900 dark:text-gray-50">
					Sign in to {siteConfig.name}
				</h2>
				<div className="mt-10">
					<Button className="mt-4 w-full inline-flex items-center gap-2">
						<RiGoogleFill className="size-5" aria-hidden={true} />
						Continue with Google
					</Button>
				</div>
				<Button asChild variant="secondary" className="mt-4 w-full">
					<Link href={siteConfig.baseLinks.magicLink}>Continue with Email</Link>
				</Button>
				<div className="mt-4 text-center">
					<Link
						href={siteConfig.baseLinks.forgotPassword}
						className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
					>
						Forgot your password?
					</Link>
				</div>
				<p className="mt-4 text-xs text-gray-500 dark:text-gray-500">
					By signing in, you agree to our{" "}
					<Link
						href="/terms"
						className="underline underline-offset-2 hover:text-gray-700 dark:hover:text-gray-300"
					>
						terms of service
					</Link>{" "}
					and{" "}
					<Link
						href="/privacy"
						className="underline underline-offset-2 hover:text-gray-700 dark:hover:text-gray-300"
					>
						privacy policy
					</Link>
					.
				</p>
				<p className="mt-4 text-center text-sm text-gray-500">
					Don&apos;t have an account?{" "}
					<Link
						href={siteConfig.baseLinks.signup}
						className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400"
					>
						Sign up
					</Link>
				</p>

				{/* Additional navigation */}
				<div className="mt-8 flex justify-center gap-4 text-sm">
					<Link
						href={siteConfig.baseLinks.marketing.about}
						className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
					>
						About
					</Link>
					<span className="text-gray-300 dark:text-gray-700">|</span>
					<Link
						href={siteConfig.baseLinks.marketing.pricing}
						className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
					>
						Pricing
					</Link>
				</div>
			</div>
		</div>
	)
}
