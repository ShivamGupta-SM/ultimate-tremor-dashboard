"use client"
import { siteConfig } from "@/app/siteConfig"
import { Divider } from "@/components/Divider"
import { Input } from "@/components/Input"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarLink,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarSubLink,
} from "@/components/Sidebar"
import { cx, focusRing } from "@/lib/utils"
import { RiArrowDownSFill } from "@remixicon/react"
import {
  House,
  Inbox,
  FileText,
  Package,
  Settings,
  BarChart3,
  Users,
  Info,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import * as React from "react"
import { Logo } from "../../../../public/Logo"
import { UserProfile } from "./UserProfile"

// Top navigation items (Home, Inbox)
const navigation = [
  {
    name: "Home",
    href: siteConfig.baseLinks.home,
    icon: House,
    notifications: false,
  },
  {
    name: "Inbox",
    href: siteConfig.baseLinks.inbox,
    icon: Inbox,
    notifications: 2,
  },
]

// Collapsible navigation sections (Sales, Products, Analytics, Onboarding, Settings, Marketing)
const navigation2 = [
  {
    name: "Sales",
    href: "#",
    icon: FileText,
    children: [
      {
        name: "Quotes",
        href: siteConfig.baseLinks.quotes.overview,
      },
      {
        name: "Orders",
        href: siteConfig.baseLinks.sales.orders,
      },
      {
        name: "Insights & Reports",
        href: siteConfig.baseLinks.sales.insights,
      },
    ],
  },
  {
    name: "Products",
    href: "#",
    icon: Package,
    children: [
      {
        name: "Items",
        href: siteConfig.baseLinks.products.items,
      },
      {
        name: "Variants",
        href: siteConfig.baseLinks.products.variants,
      },
      {
        name: "Suppliers",
        href: siteConfig.baseLinks.products.suppliers,
      },
    ],
  },
  {
    name: "Analytics",
    href: "#",
    icon: BarChart3,
    children: [
      {
        name: "Agents",
        href: siteConfig.baseLinks.analytics.agents,
      },
      {
        name: "Retention",
        href: siteConfig.baseLinks.analytics.retention,
      },
      {
        name: "Support",
        href: siteConfig.baseLinks.analytics.support,
      },
      {
        name: "Workflow",
        href: siteConfig.baseLinks.analytics.workflow,
      },
      {
        name: "Reports",
        href: siteConfig.baseLinks.analytics.reports,
      },
      {
        name: "Transactions",
        href: siteConfig.baseLinks.analytics.transactions,
      },
    ],
  },
  {
    name: "Onboarding",
    href: "#",
    icon: Users,
    children: [
      {
        name: "Employees",
        href: siteConfig.baseLinks.onboarding.employees,
      },
      {
        name: "Infrastructure",
        href: siteConfig.baseLinks.onboarding.infrastructure,
      },
      {
        name: "Products",
        href: siteConfig.baseLinks.onboarding.products,
      },
    ],
  },
  {
    name: "Settings",
    href: "#",
    icon: Settings,
    children: [
      {
        name: "General",
        href: siteConfig.baseLinks.settings.general,
      },
      {
        name: "Billing",
        href: siteConfig.baseLinks.settings.billing,
      },
      {
        name: "Users",
        href: siteConfig.baseLinks.settings.users,
      },
      {
        name: "Audit",
        href: siteConfig.baseLinks.settings.audit,
      },
    ],
  },
  {
    name: "Marketing",
    href: "#",
    icon: Info,
    children: [
      {
        name: "About",
        href: siteConfig.baseLinks.marketing.about,
      },
      {
        name: "Pricing",
        href: siteConfig.baseLinks.marketing.pricing,
      },
    ],
  },
]

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const [openMenus, setOpenMenus] = React.useState<string[]>([
    "Sales", // Default open Sales section
  ])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(href)
  }

  // Check if any child of a section is active
  const isSectionActive = (children: { href: string }[]) => {
    return children.some((child) => isActive(child.href))
  }

  const toggleMenu = (name: string) => {
    setOpenMenus((prev: string[]) =>
      prev.includes(name)
        ? prev.filter((item: string) => item !== name)
        : [...prev, name],
    )
  }
  return (
    <Sidebar {...props} className="bg-gray-50 dark:bg-gray-925">
      <SidebarHeader className="px-3 py-4">
        <Link href={siteConfig.baseLinks.home} className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md bg-white p-1.5 shadow-sm ring-1 ring-gray-200 dark:bg-gray-900 dark:ring-gray-800">
            <Logo className="size-6 text-blue-500 dark:text-blue-500" />
          </span>
          <div>
            <span className="block text-sm font-semibold text-gray-900 dark:text-gray-50">
              {siteConfig.name}
            </span>
            <span className="block text-xs text-gray-900 dark:text-gray-50">
              Premium Starter Plan
            </span>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <Input
              type="search"
              placeholder="Search items..."
              className="[&>input]:sm:py-1.5"
            />
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="pt-0">
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {navigation.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarLink
                    href={item.href}
                    isActive={isActive(item.href)}
                    icon={item.icon}
                    notifications={item.notifications}
                  >
                    {item.name}
                  </SidebarLink>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="px-3">
          <Divider className="my-0 py-0" />
        </div>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-4">
              {navigation2.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={cx(
                      "flex w-full items-center justify-between gap-x-2.5 rounded-md p-2 text-base text-gray-900 transition hover:bg-gray-200/50 sm:text-sm dark:text-gray-400 hover:dark:bg-gray-900 hover:dark:text-gray-50",
                      focusRing,
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <item.icon
                        className="size-[18px] shrink-0"
                        aria-hidden="true"
                      />
                      {item.name}
                    </div>
                    <RiArrowDownSFill
                      className={cx(
                        openMenus.includes(item.name)
                          ? "rotate-0"
                          : "-rotate-90",
                        "size-5 shrink-0 transform text-gray-400 transition-transform duration-150 ease-in-out dark:text-gray-600",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {item.children && openMenus.includes(item.name) && (
                    <SidebarMenuSub>
                      <div className="absolute inset-y-0 left-4 w-px bg-gray-300 dark:bg-gray-800" />
                      {item.children.map((child) => (
                        <SidebarMenuItem key={child.name}>
                          <SidebarSubLink
                            href={child.href}
                            isActive={isActive(child.href)}
                          >
                            {child.name}
                          </SidebarSubLink>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="border-t border-gray-200 dark:border-gray-800" />
        <UserProfile />
      </SidebarFooter>
    </Sidebar>
  )
}
