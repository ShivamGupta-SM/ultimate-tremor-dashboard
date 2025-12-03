import Link from "next/link"
import { siteConfig } from "@/app/siteConfig"
import { Button } from "@/components/Button"
import { Logo } from "../../../public/Logo"

const navigation = [
	{ name: "About", href: siteConfig.baseLinks.marketing.about },
	{ name: "Pricing", href: siteConfig.baseLinks.marketing.pricing },
]

function MarketingHeader() {
	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/80">
			<nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
				<div className="flex items-center gap-8">
					<Link href="/" className="flex items-center gap-2">
						<Logo className="size-7 text-blue-500" aria-hidden="true" />
						<span className="text-lg font-semibold text-gray-900 dark:text-gray-50">
							{siteConfig.name}
						</span>
					</Link>
					<div className="hidden items-center gap-6 md:flex">
						{navigation.map((item) => (
							<Link
								key={item.name}
								href={item.href}
								className="text-sm font-medium text-gray-600 transition hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
							>
								{item.name}
							</Link>
						))}
					</div>
				</div>
				<div className="flex items-center gap-3">
					<Button variant="ghost" asChild>
						<Link href={siteConfig.baseLinks.login}>Sign in</Link>
					</Button>
					<Button asChild>
						<Link href="/">Go to Dashboard</Link>
					</Button>
				</div>
			</nav>
		</header>
	)
}

export default function MarketingLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<>
			<MarketingHeader />
			<main className="mx-auto mt-36 max-w-6xl px-4">{children}</main>
		</>
	)
}
