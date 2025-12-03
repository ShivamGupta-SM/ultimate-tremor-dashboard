"use client"
import { AreaChart } from "@/components/AreaChart"
import { BarChart } from "@/components/BarChart"
import { Button } from "@/components/Button"
import { cx } from "@/lib/utils"
import { Download, TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Target } from "lucide-react"

const salesData = [
  { date: "Jan 24", Sales: 2890, Revenue: 2338 },
  { date: "Feb 24", Sales: 2756, Revenue: 2103 },
  { date: "Mar 24", Sales: 3322, Revenue: 2194 },
  { date: "Apr 24", Sales: 3470, Revenue: 2108 },
  { date: "May 24", Sales: 3475, Revenue: 1812 },
  { date: "Jun 24", Sales: 3129, Revenue: 1726 },
  { date: "Jul 24", Sales: 3490, Revenue: 1982 },
  { date: "Aug 24", Sales: 2903, Revenue: 2012 },
  { date: "Sep 24", Sales: 2643, Revenue: 2342 },
  { date: "Oct 24", Sales: 2837, Revenue: 2473 },
  { date: "Nov 24", Sales: 2954, Revenue: 3848 },
  { date: "Dec 24", Sales: 3239, Revenue: 3736 },
]

const topProductsData = [
  { name: "Enterprise Suite", value: 456 },
  { name: "Professional Plan", value: 351 },
  { name: "Starter Package", value: 271 },
  { name: "Basic License", value: 191 },
  { name: "Add-on Services", value: 91 },
]

const topRegionsData = [
  { name: "North America", value: 1234 },
  { name: "Europe", value: 987 },
  { name: "Asia Pacific", value: 654 },
  { name: "Latin America", value: 321 },
  { name: "Middle East", value: 156 },
]

const kpis = [
  {
    title: "Total Revenue",
    value: "$248,500",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Total Orders",
    value: "1,248",
    change: "+8.2%",
    trend: "up",
    icon: ShoppingCart,
  },
  {
    title: "Active Customers",
    value: "3,856",
    change: "+15.3%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "-2.1%",
    trend: "down",
    icon: Target,
  },
]

export default function InsightsPage() {
  return (
    <div className="p-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pt-7">
    <section aria-label="Insights & Reports">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-gray-50">
            Insights & Reports
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Comprehensive analytics and performance metrics
          </p>
        </div>
        <Button variant="secondary" className="gap-2 py-1.5">
          <Download className="size-4" />
          Export Report
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.title}
            className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-950"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {kpi.title}
              </span>
              <kpi.icon className="size-5 text-gray-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-gray-900 dark:text-gray-50">
                {kpi.value}
              </span>
              <span
                className={cx(
                  "flex items-center text-sm font-medium",
                  kpi.trend === "up"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400"
                )}
              >
                {kpi.trend === "up" ? (
                  <TrendingUp className="mr-0.5 size-4" />
                ) : (
                  <TrendingDown className="mr-0.5 size-4" />
                )}
                {kpi.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
        <h2 className="text-base font-semibold text-gray-900 dark:text-gray-50">
          Sales Performance
        </h2>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Monthly sales and revenue trends
        </p>
        <AreaChart
          className="mt-4 h-72"
          data={salesData}
          index="date"
          categories={["Sales", "Revenue"]}
          colors={["blue", "emerald"]}
          valueFormatter={(value: number) => `$${value.toLocaleString()}`}
          showLegend
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-50">
            Top Products
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Best performing products by sales
          </p>
          <BarChart
            className="mt-4 h-48"
            data={topProductsData}
            index="name"
            categories={["value"]}
            colors={["blue"]}
            layout="vertical"
            showLegend={false}
          />
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
          <h2 className="text-base font-semibold text-gray-900 dark:text-gray-50">
            Top Regions
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Sales distribution by region
          </p>
          <BarChart
            className="mt-4 h-48"
            data={topRegionsData}
            index="name"
            categories={["value"]}
            colors={["emerald"]}
            layout="vertical"
            showLegend={false}
          />
        </div>
      </div>
    </section>
    </div>
  )
}
