"use client"
import { Badge } from "@/components/Badge"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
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
import { Plus, Copy, Layers } from "lucide-react"

const variants = [
  {
    id: "VAR-001",
    parentSku: "SKU-001",
    name: "Enterprise Software License - Annual",
    option: "Annual",
    price: "$2,499.00",
    active: true,
  },
  {
    id: "VAR-002",
    parentSku: "SKU-001",
    name: "Enterprise Software License - Monthly",
    option: "Monthly",
    price: "$249.00",
    active: true,
  },
  {
    id: "VAR-003",
    parentSku: "SKU-003",
    name: "Cloud Storage - 1TB - US Region",
    option: "US Region",
    price: "$49.99",
    active: true,
  },
  {
    id: "VAR-004",
    parentSku: "SKU-003",
    name: "Cloud Storage - 1TB - EU Region",
    option: "EU Region",
    price: "$54.99",
    active: true,
  },
  {
    id: "VAR-005",
    parentSku: "SKU-005",
    name: "Security Suite Pro - Standard",
    option: "Standard",
    price: "$1,299.00",
    active: true,
  },
  {
    id: "VAR-006",
    parentSku: "SKU-005",
    name: "Security Suite Pro - Enterprise",
    option: "Enterprise",
    price: "$2,499.00",
    active: false,
  },
]

export default function VariantsPage() {
  return (
    <div className="p-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pt-7">
    <section aria-label="Variants">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-gray-50">
            Variants
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage product variations and options
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            type="search"
            placeholder="Search variants..."
            className="w-full sm:w-64 [&>input]:py-1.5"
          />
          <Button className="gap-2 py-1.5">
            <Plus className="size-4" />
            Add Variant
          </Button>
        </div>
      </div>

      <TableRoot className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Variant ID</TableHeaderCell>
              <TableHeaderCell>Parent SKU</TableHeaderCell>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Option</TableHeaderCell>
              <TableHeaderCell>Price</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Actions</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {variants.map((variant) => (
              <TableRow key={variant.id}>
                <TableCell className="font-mono text-sm">{variant.id}</TableCell>
                <TableCell className="font-mono text-sm text-gray-500">
                  {variant.parentSku}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Layers className="size-4 text-gray-400" />
                    {variant.name}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="neutral" className="rounded-full">
                    {variant.option}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">{variant.price}</TableCell>
                <TableCell>
                  <Badge
                    variant={variant.active ? "success" : "neutral"}
                    className="rounded-full"
                  >
                    {variant.active ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <button className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800">
                    <Copy className="size-4" />
                  </button>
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
