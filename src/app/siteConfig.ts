export const siteConfig = {
	name: "Innovex Systems",
	url: "https://dashboard.tremor.so",
	description: "The ultimate dashboard template.",
	baseLinks: {
		// Main routes
		home: "/",
		inbox: "/inbox",
		details: "/details",

		// Sales routes
		sales: {
			quotes: "/quotes/overview",
			orders: "/orders",
			insights: "/insights",
		},

		// Products routes
		products: {
			items: "/items",
			variants: "/variants",
			suppliers: "/suppliers",
		},

		// Quotes routes (sub-pages)
		quotes: {
			overview: "/quotes/overview",
			monitoring: "/quotes/monitoring",
			audits: "/quotes/audits",
		},

		// Analytics routes (from template-overview-main)
		analytics: {
			agents: "/agents",
			retention: "/retention",
			support: "/support",
			workflow: "/workflow",
			reports: "/reports",
			transactions: "/transactions",
		},

		// Onboarding routes (from template-insights-main)
		onboarding: {
			employees: "/onboarding/employees",
			infrastructure: "/onboarding/infrastructure",
			products: "/onboarding/products",
		},

		// Settings routes
		settings: {
			general: "/settings/general",
			billing: "/settings/billing",
			users: "/settings/users",
			audit: "/settings/audit",
			account: "/settings/account",
			security: "/settings/security",
			sessions: "/settings/sessions",
			apiKeys: "/settings/api-keys",
		},

		// Organization/Team routes
		organization: {
			list: "/organization",
			settings: "/organization/settings",
			members: "/organization/members",
		},

		// Marketing routes (from template-database-main)
		marketing: {
			about: "/about",
			pricing: "/pricing",
		},

		// Component showcase
		components: {
			overview: "/components",
			auth: "/components/auth",
		},

		// Auth routes
		login: "/login",
		signup: "/signup",
		magicLink: "/magic-link",
		forgotPassword: "/forgot-password",
		resetPassword: "/reset-password",
	},
}

export type siteConfig = typeof siteConfig
