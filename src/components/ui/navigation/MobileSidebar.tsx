import {
	RiBarChartBoxLine,
	RiBox3Line,
	RiBuilding2Line,
	RiCustomerService2Line,
	RiExchangeDollarLine,
	RiFileListLine,
	RiFlowChart,
	RiGroupLine,
	RiHistoryLine,
	RiHome2Line,
	RiInboxLine,
	RiKeyLine,
	RiLineChartLine,
	RiLinkM,
	RiListCheck,
	RiLoopLeftLine,
	RiMenuLine,
	RiPriceTag3Line,
	RiRadarLine,
	RiSettings5Line,
	RiShieldCheckLine,
	RiShieldUserLine,
	RiShoppingCartLine,
	RiSmartphoneLine,
	RiTeamLine,
	RiTruckLine,
	RiUserLine,
	RiUserSettingsLine,
	RiWalletLine,
} from "@remixicon/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/app/siteConfig"
import { Button } from "@/components/Button"
import {
	Drawer,
	DrawerBody,
	DrawerClose,
	DrawerContent,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@/components/Drawer"
import { cx, focusRing } from "@/lib/utils"

type NavItem = {
	name: string
	href: string
	icon: React.ComponentType<{ className?: string }>
}

type NavSection = {
	label: string
	items: NavItem[]
}

// Dashboard mobile navigation - only internal dashboard pages
// Marketing pages (about, pricing) and auth (login) have their own layouts/headers
const navigation: NavSection[] = [
	{
		label: "Overview",
		items: [
			{ name: "Home", href: siteConfig.baseLinks.home, icon: RiHome2Line },
			{ name: "Inbox", href: siteConfig.baseLinks.inbox, icon: RiInboxLine },
		],
	},
	{
		label: "Sales",
		items: [
			{ name: "Quotes", href: siteConfig.baseLinks.sales.quotes, icon: RiFileListLine },
			{ name: "Orders", href: siteConfig.baseLinks.sales.orders, icon: RiShoppingCartLine },
			{ name: "Insights", href: siteConfig.baseLinks.sales.insights, icon: RiLineChartLine },
		],
	},
	{
		label: "Products",
		items: [
			{ name: "Items", href: siteConfig.baseLinks.products.items, icon: RiBox3Line },
			{ name: "Variants", href: siteConfig.baseLinks.products.variants, icon: RiPriceTag3Line },
			{ name: "Suppliers", href: siteConfig.baseLinks.products.suppliers, icon: RiTruckLine },
		],
	},
	{
		label: "Quotes",
		items: [
			{ name: "Overview", href: siteConfig.baseLinks.quotes.overview, icon: RiListCheck },
			{ name: "Monitoring", href: siteConfig.baseLinks.quotes.monitoring, icon: RiRadarLine },
			{ name: "Audits", href: siteConfig.baseLinks.quotes.audits, icon: RiShieldCheckLine },
		],
	},
	{
		label: "Analytics",
		items: [
			{ name: "Agents", href: siteConfig.baseLinks.analytics.agents, icon: RiTeamLine },
			{ name: "Retention", href: siteConfig.baseLinks.analytics.retention, icon: RiLoopLeftLine },
			{
				name: "Support",
				href: siteConfig.baseLinks.analytics.support,
				icon: RiCustomerService2Line,
			},
			{ name: "Workflow", href: siteConfig.baseLinks.analytics.workflow, icon: RiFlowChart },
			{ name: "Reports", href: siteConfig.baseLinks.analytics.reports, icon: RiBarChartBoxLine },
			{
				name: "Transactions",
				href: siteConfig.baseLinks.analytics.transactions,
				icon: RiExchangeDollarLine,
			},
		],
	},
	{
		label: "Organization",
		items: [
			{
				name: "Organizations",
				href: siteConfig.baseLinks.organization.list,
				icon: RiBuilding2Line,
			},
			{ name: "Members", href: siteConfig.baseLinks.organization.members, icon: RiGroupLine },
		],
	},
	{
		label: "Settings",
		items: [
			{ name: "General", href: siteConfig.baseLinks.settings.general, icon: RiSettings5Line },
			{ name: "Account", href: siteConfig.baseLinks.settings.account, icon: RiUserLine },
			{ name: "Security", href: siteConfig.baseLinks.settings.security, icon: RiShieldUserLine },
			{ name: "Sessions", href: siteConfig.baseLinks.settings.sessions, icon: RiSmartphoneLine },
			{ name: "API Keys", href: siteConfig.baseLinks.settings.apiKeys, icon: RiKeyLine },
			{ name: "Billing", href: siteConfig.baseLinks.settings.billing, icon: RiWalletLine },
			{ name: "Users", href: siteConfig.baseLinks.settings.users, icon: RiUserSettingsLine },
			{ name: "Audit Log", href: siteConfig.baseLinks.settings.audit, icon: RiHistoryLine },
		],
	},
]

const shortcuts = [
	{
		name: "Add new user",
		href: "/settings/users",
		icon: RiLinkM,
	},
	{
		name: "Workspace usage",
		href: "/settings/billing#billing-overview",
		icon: RiLinkM,
	},
	{
		name: "Cost spend control",
		href: "/settings/billing#cost-spend-control",
		icon: RiLinkM,
	},
	{
		name: "Overview – Rows written",
		href: "/overview#usage-overview",
		icon: RiLinkM,
	},
] as const

export default function MobileSidebar() {
	const pathname = usePathname()
	const isActive = (itemHref: string) => {
		if (itemHref === siteConfig.baseLinks.home) {
			return pathname === "/"
		}
		return pathname === itemHref || pathname.startsWith(itemHref)
	}
	return (
		<Drawer>
			<DrawerTrigger asChild>
				<Button
					variant="ghost"
					aria-label="open sidebar"
					className="group flex items-center rounded-md p-2 text-sm font-medium hover:bg-gray-100 data-[state=open]:bg-gray-100 data-[state=open]:bg-gray-400/10 dark:hover:bg-gray-400/10"
				>
					<RiMenuLine className="size-6 shrink-0 sm:size-5" aria-hidden="true" />
				</Button>
			</DrawerTrigger>
			<DrawerContent className="sm:max-w-lg">
				<DrawerHeader>
					<DrawerTitle>Retail Analytics</DrawerTitle>
				</DrawerHeader>
				<DrawerBody>
					<nav
						aria-label="core mobile navigation links"
						className="flex flex-1 flex-col space-y-6 overflow-y-auto"
					>
						{navigation.map((section) => (
							<div key={section.label}>
								<span className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
									{section.label}
								</span>
								<ul className="mt-2 space-y-1">
									{section.items.map((item) => (
										<li key={item.name}>
											<DrawerClose asChild>
												<Link
													href={item.href}
													className={cx(
														isActive(item.href)
															? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
															: "text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50",
														"flex items-center gap-x-2.5 rounded-md px-2 py-1.5 text-base font-medium transition hover:bg-gray-100 sm:text-sm dark:hover:bg-gray-900",
														focusRing
													)}
												>
													<item.icon className="size-5 shrink-0" aria-hidden="true" />
													{item.name}
												</Link>
											</DrawerClose>
										</li>
									))}
								</ul>
							</div>
						))}
						<div>
							<span className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
								Shortcuts
							</span>
							<ul aria-label="shortcuts" className="mt-2 space-y-0.5">
								{shortcuts.map((item) => (
									<li key={item.name}>
										<DrawerClose asChild>
											<Link
												href={item.href}
												className={cx(
													pathname === item.href || pathname.includes(item.href)
														? "text-indigo-600 dark:text-indigo-400"
														: "text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50",
													"flex items-center gap-x-2.5 rounded-md px-2 py-1.5 font-medium transition hover:bg-gray-100 sm:text-sm dark:hover:bg-gray-900",
													focusRing
												)}
											>
												<item.icon className="size-4 shrink-0" aria-hidden="true" />
												{item.name}
											</Link>
										</DrawerClose>
									</li>
								))}
							</ul>
						</div>
					</nav>
				</DrawerBody>
			</DrawerContent>
		</Drawer>
	)
}
