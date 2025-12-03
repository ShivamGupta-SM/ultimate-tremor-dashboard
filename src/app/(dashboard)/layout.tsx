import { cookies } from "next/headers"
import { SidebarProvider, SidebarTrigger } from "@/components/Sidebar"
import { AppSidebar } from "@/components/ui/navigation/AppSidebar"
import { Breadcrumbs } from "@/components/ui/navigation/Breadcrumbs"

export default async function DashboardLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	const cookieStore = await cookies()
	const sidebarCookie = cookieStore.get("sidebar:state")?.value
	const defaultOpen = sidebarCookie === undefined ? true : sidebarCookie === "true"

	return (
		<SidebarProvider defaultOpen={defaultOpen}>
			<AppSidebar />
			<div className="w-full">
				<header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 border-b border-gray-200 bg-white px-4 dark:border-gray-800 dark:bg-gray-950">
					<SidebarTrigger className="-ml-1" />
					<div className="mr-2 h-4 w-px bg-gray-200 dark:bg-gray-800" />
					<Breadcrumbs />
				</header>
				<main className="p-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pt-7">{children}</main>
			</div>
		</SidebarProvider>
	)
}
