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
import { Download, Plus, Package } from "lucide-react"

const items = [
  {
    sku: "SKU-001",
    name: "Enterprise Software License",
    category: "Software",
    price: "$2,499.00",
    stock: 150,
    status: "In Stock",
  },
  {
    sku: "SKU-002",
    name: "Professional Support Package",
    category: "Services",
    price: "$999.00",
    stock: 0,
    status: "Out of Stock",
  },
  {
    sku: "SKU-003",
    name: "Cloud Storage - 1TB",
    category: "Cloud",
    price: "$49.99",
    stock: 500,
    status: "In Stock",
  },
  {
    sku: "SKU-004",
    name: "API Integration Module",
    category: "Software",
    price: "$599.00",
    stock: 25,
    status: "Low Stock",
  },
  {
    sku: "SKU-005",
    name: "Security Suite Pro",
    category: "Security",
    price: "$1,299.00",
    stock: 75,
    status: "In Stock",
  },
  {
    sku: "SKU-006",
    name: "Analytics Dashboard",
    category: "Software",
    price: "$799.00",
    stock: 10,
    status: "Low Stock",
  },
]

const getStatusVariant = (status: string) => {
  switch (status) {
    case "In Stock":
      return "success"
    case "Low Stock":
      return "warning"
    case "Out of Stock":
      return "error"
    default:
      return "neutral"
  }
}

export default function ItemsPage() {
  return (
    <div className="p-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pt-7">
    <section aria-label="Items">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-gray-50">
            Items
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your product inventory
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            type="search"
            placeholder="Search items..."
            className="w-full sm:w-64 [&>input]:py-1.5"
          />
          <Select>
            <SelectTrigger className="w-full py-1.5 sm:w-36">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="software">Software</SelectItem>
              <SelectItem value="services">Services</SelectItem>
              <SelectItem value="cloud">Cloud</SelectItem>
              <SelectItem value="security">Security</SelectItem>
            </SelectContent>
          </Select>
          <Button className="gap-2 py-1.5">
            <Plus className="size-4" />
            Add Item
          </Button>
        </div>
      </div>

      <TableRoot className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>SKU</TableHeaderCell>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Category</TableHeaderCell>
              <TableHeaderCell>Price</TableHeaderCell>
              <TableHeaderCell>Stock</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.sku}>
                <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Package className="size-4 text-gray-400" />
                    {item.name}
                  </div>
                </TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell className="font-medium">{item.price}</TableCell>
                <TableCell>{item.stock}</TableCell>
                <TableCell>
                  <Badge
                    variant={getStatusVariant(item.status)}
                    className="rounded-full"
                  >
                    {item.status}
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
