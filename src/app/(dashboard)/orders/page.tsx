"use client"
import { Download } from "lucide-react"
import { Badge } from "@/components/Badge"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/Select"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeaderCell,
	TableRoot,
	TableRow,
} from "@/components/Table"

const orders = [
	{
		id: "ORD-001",
		customer: "Acme Corporation",
		date: "2024-12-01",
		amount: "$12,500.00",
		status: "Completed",
		items: 5,
	},
	{
		id: "ORD-002",
		customer: "TechStart Inc",
		date: "2024-12-02",
		amount: "$8,750.00",
		status: "Processing",
		items: 3,
	},
	{
		id: "ORD-003",
		customer: "Global Solutions",
		date: "2024-12-03",
		amount: "$24,100.00",
		status: "Shipped",
		items: 8,
	},
	{
		id: "ORD-004",
		customer: "Innovex Labs",
		date: "2024-12-04",
		amount: "$5,200.00",
		status: "Pending",
		items: 2,
	},
	{
		id: "ORD-005",
		customer: "DataFlow Systems",
		date: "2024-12-05",
		amount: "$18,900.00",
		status: "Completed",
		items: 6,
	},
	{
		id: "ORD-006",
		customer: "CloudBase Corp",
		date: "2024-12-06",
		amount: "$31,450.00",
		status: "Processing",
		items: 12,
	},
]

const getStatusVariant = (status: string) => {
	switch (status) {
		case "Completed":
			return "success"
		case "Processing":
			return "default"
		case "Shipped":
			return "warning"
		case "Pending":
			return "neutral"
		default:
			return "neutral"
	}
}

export default function OrdersPage() {
	return (
		<section aria-label="Orders">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-gray-50">
						Orders
					</h1>
					<p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
						Manage and track all customer orders
					</p>
				</div>
				<div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
					<Input
						type="search"
						placeholder="Search orders..."
						className="w-full sm:w-64 [&>input]:py-1.5"
					/>
					<div className="flex gap-2">
						<Select>
							<SelectTrigger className="flex-1 py-1.5 sm:w-36 sm:flex-none">
								<SelectValue placeholder="Status" />
							</SelectTrigger>
							<SelectContent align="end">
								<SelectItem value="all">All</SelectItem>
								<SelectItem value="completed">Completed</SelectItem>
								<SelectItem value="processing">Processing</SelectItem>
								<SelectItem value="shipped">Shipped</SelectItem>
								<SelectItem value="pending">Pending</SelectItem>
							</SelectContent>
						</Select>
						<Button variant="secondary" className="gap-2 py-1.5">
							<Download className="size-4" />
							<span className="hidden sm:inline">Export</span>
						</Button>
					</div>
				</div>
			</div>

			<div className="-mx-4 mt-6 overflow-x-auto sm:-mx-6 lg:-mx-10">
				<div className="inline-block min-w-full px-4 align-middle sm:px-6 lg:px-10">
					<TableRoot className="rounded-lg border border-gray-200 dark:border-gray-800">
						<Table>
							<TableHead>
								<TableRow>
									<TableHeaderCell className="whitespace-nowrap">Order ID</TableHeaderCell>
									<TableHeaderCell className="whitespace-nowrap">Customer</TableHeaderCell>
									<TableHeaderCell className="whitespace-nowrap">Date</TableHeaderCell>
									<TableHeaderCell className="whitespace-nowrap">Items</TableHeaderCell>
									<TableHeaderCell className="whitespace-nowrap">Amount</TableHeaderCell>
									<TableHeaderCell className="whitespace-nowrap">Status</TableHeaderCell>
								</TableRow>
							</TableHead>
							<TableBody>
								{orders.map((order) => (
									<TableRow key={order.id}>
										<TableCell className="whitespace-nowrap font-medium">{order.id}</TableCell>
										<TableCell className="whitespace-nowrap">{order.customer}</TableCell>
										<TableCell className="whitespace-nowrap">{order.date}</TableCell>
										<TableCell className="whitespace-nowrap">{order.items}</TableCell>
										<TableCell className="whitespace-nowrap font-medium">{order.amount}</TableCell>
										<TableCell className="whitespace-nowrap">
											<Badge variant={getStatusVariant(order.status)} className="rounded-full">
												{order.status}
											</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</TableRoot>
				</div>
			</div>
		</section>
	)
}
