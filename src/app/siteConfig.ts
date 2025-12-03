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
    },

    // Marketing routes (from template-database-main)
    marketing: {
      about: "/about",
      pricing: "/pricing",
    },

    // Auth
    login: "/login",
  },
}

export type siteConfig = typeof siteConfig
