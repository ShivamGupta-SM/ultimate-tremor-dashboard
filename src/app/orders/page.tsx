"use client"
import { Badge } from "@/components/Badge"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/Select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRoot,
  TableRow,
} from "@/components/Table"
import { cx } from "@/lib/utils"
import { Download, Filter } from "lucide-react"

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
    <div className="p-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pt-7">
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
        <div className="flex flex-wrap items-center gap-2">
          <Input
            type="search"
            placeholder="Search orders..."
            className="w-full sm:w-64 [&>input]:py-1.5"
          />
          <Select>
            <SelectTrigger className="w-full py-1.5 sm:w-36">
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
            Export
          </Button>
        </div>
      </div>

      <TableRoot className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Order ID</TableHeaderCell>
              <TableHeaderCell>Customer</TableHeaderCell>
              <TableHeaderCell>Date</TableHeaderCell>
              <TableHeaderCell>Items</TableHeaderCell>
              <TableHeaderCell>Amount</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>{order.items}</TableCell>
                <TableCell className="font-medium">{order.amount}</TableCell>
                <TableCell>
                  <Badge
                    variant={getStatusVariant(order.status)}
                    className="rounded-full"
                  >
                    {order.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableRoot>
    </section>
    </div>
  )
}
