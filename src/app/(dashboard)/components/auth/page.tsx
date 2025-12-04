"use client"

import { RiArrowLeftLine } from "@remixicon/react"
import Link from "next/link"
import React from "react"
// Logins
// Signups
// Password Reset
// Verification
// Magic Link
// Account & Security Settings
// Team Management
import {
	AccountSettings01,
	AccountSettings02,
	ApiKeys01,
	EmailVerification01,
	EmailVerification02,
	EmailVerification03,
	ForgotPassword01,
	ForgotPassword02,
	Login01,
	Login02,
	Login03,
	Login04,
	Login05,
	Login06,
	Login07,
	Login08,
	Login09,
	Login10,
	MagicLink01,
	MagicLink02,
	OrganizationSettings01,
	OrganizationSwitcher01,
	OrganizationsList01,
	PasswordResetSuccess,
	ResetPassword01,
	ResetPassword02,
	SecuritySettings01,
	Sessions01,
	SignUp01,
	SignUp02,
	SignUp03,
	SignUp04,
	TeamMembers01,
	TwoFactor01,
	TwoFactor02,
	TwoFactorSetup01,
} from "@/content/components"

type ComponentDemo = {
	name: string
	component: React.ComponentType
}

type ComponentCategory = {
	title: string
	components: ComponentDemo[]
}

const categories: ComponentCategory[] = [
	{
		title: "Login Pages",
		components: [
			{ name: "Login01", component: Login01 },
			{ name: "Login02", component: Login02 },
			{ name: "Login03", component: Login03 },
			{ name: "Login04", component: Login04 },
			{ name: "Login05", component: Login05 },
			{ name: "Login06", component: Login06 },
			{ name: "Login07", component: Login07 },
			{ name: "Login08", component: Login08 },
			{ name: "Login09", component: Login09 },
			{ name: "Login10", component: Login10 },
		],
	},
	{
		title: "Sign Up Pages",
		components: [
			{ name: "SignUp01", component: SignUp01 },
			{ name: "SignUp02", component: SignUp02 },
			{ name: "SignUp03", component: SignUp03 },
			{ name: "SignUp04", component: SignUp04 },
		],
	},
	{
		title: "Password Reset",
		components: [
			{ name: "ForgotPassword01", component: ForgotPassword01 },
			{ name: "ForgotPassword02", component: ForgotPassword02 },
			{ name: "ResetPassword01", component: ResetPassword01 },
			{ name: "ResetPassword02", component: ResetPassword02 },
			{ name: "PasswordResetSuccess", component: PasswordResetSuccess },
		],
	},
	{
		title: "Verification",
		components: [
			{ name: "TwoFactor01", component: TwoFactor01 },
			{ name: "TwoFactor02", component: TwoFactor02 },
			{ name: "EmailVerification01", component: EmailVerification01 },
			{ name: "EmailVerification02", component: EmailVerification02 },
			{ name: "EmailVerification03", component: EmailVerification03 },
		],
	},
	{
		title: "Magic Link",
		components: [
			{ name: "MagicLink01", component: MagicLink01 },
			{ name: "MagicLink02", component: MagicLink02 },
		],
	},
	{
		title: "Account Settings",
		components: [
			{ name: "AccountSettings01", component: AccountSettings01 },
			{ name: "AccountSettings02", component: AccountSettings02 },
		],
	},
	{
		title: "Security Settings",
		components: [
			{ name: "SecuritySettings01", component: SecuritySettings01 },
			{ name: "TwoFactorSetup01", component: TwoFactorSetup01 },
		],
	},
	{
		title: "Session Management",
		components: [{ name: "Sessions01", component: Sessions01 }],
	},
	{
		title: "API Keys",
		components: [{ name: "ApiKeys01", component: ApiKeys01 }],
	},
	{
		title: "Team & Organization",
		components: [
			{ name: "OrganizationSwitcher01", component: OrganizationSwitcher01 },
			{ name: "OrganizationsList01", component: OrganizationsList01 },
			{ name: "TeamMembers01", component: TeamMembers01 },
			{ name: "OrganizationSettings01", component: OrganizationSettings01 },
		],
	},
]

export default function AuthComponentsShowcase() {
	const [selectedCategory, setSelectedCategory] = React.useState(0)
	const [selectedComponent, setSelectedComponent] = React.useState(0)

	const currentCategory = categories[selectedCategory]
	const CurrentComponent = currentCategory.components[selectedComponent].component

	return (
		<div className="min-h-screen bg-gray-50 dark:bg-gray-950">
			{/* Header */}
			<div className="border-b border-gray-200 bg-white px-4 py-3 sm:px-6 sm:py-4 dark:border-gray-800 dark:bg-gray-900">
				<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex items-center gap-3 sm:gap-4">
						<Link
							href="/components"
							className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 dark:hover:text-gray-50"
						>
							<RiArrowLeftLine className="size-4" />
							<span className="hidden sm:inline">Back</span>
						</Link>
						<h1 className="text-lg font-bold text-gray-900 sm:text-xl dark:text-gray-50">
							Auth Components
						</h1>
					</div>
					<div className="text-xs text-gray-500 sm:text-sm">
						{categories.reduce((acc, cat) => acc + cat.components.length, 0)} components
					</div>
				</div>
			</div>

			<div className="flex flex-col lg:flex-row">
				{/* Sidebar - horizontal scroll on mobile, vertical sidebar on desktop */}
				<div className="shrink-0 border-b border-gray-200 bg-white lg:w-72 lg:border-b-0 lg:border-r dark:border-gray-800 dark:bg-gray-900">
					<div className="overflow-x-auto p-3 lg:h-[calc(100vh-73px)] lg:overflow-y-auto lg:p-4">
						{/* Mobile: horizontal chips */}
						<div className="flex gap-2 lg:hidden">
							{categories.flatMap((category, catIndex) =>
								category.components.map((comp, compIndex) => (
									<button
										type="button"
										key={comp.name}
										onClick={() => {
											setSelectedCategory(catIndex)
											setSelectedComponent(compIndex)
										}}
										className={`shrink-0 rounded-full px-3 py-1.5 text-xs transition ${
											selectedCategory === catIndex && selectedComponent === compIndex
												? "bg-blue-500 text-white"
												: "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300"
										}`}
									>
										{comp.name}
									</button>
								))
							)}
						</div>
						{/* Desktop: vertical list */}
						<div className="hidden lg:block">
							{categories.map((category, catIndex) => (
								<div key={category.title} className="mb-6">
									<h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
										{category.title} ({category.components.length})
									</h3>
									<div className="space-y-1">
										{category.components.map((comp, compIndex) => (
											<button
												type="button"
												key={comp.name}
												onClick={() => {
													setSelectedCategory(catIndex)
													setSelectedComponent(compIndex)
												}}
												className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
													selectedCategory === catIndex && selectedComponent === compIndex
														? "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
														: "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
												}`}
											>
												{comp.name}
											</button>
										))}
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Preview Area */}
				<div className="flex-1 overflow-auto">
					<div className="p-4 sm:p-6">
						<div className="mb-3 flex flex-col gap-2 sm:mb-4 sm:flex-row sm:items-center sm:justify-between">
							<h2 className="text-base font-semibold text-gray-900 sm:text-lg dark:text-gray-50">
								{currentCategory.components[selectedComponent].name}
							</h2>
							<span className="w-fit rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
								{currentCategory.title}
							</span>
						</div>
						<div className="overflow-x-auto rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-8 dark:border-gray-800 dark:bg-gray-900">
							<CurrentComponent />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
