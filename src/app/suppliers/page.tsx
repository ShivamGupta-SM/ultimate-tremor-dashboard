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
import { Plus, Building2, Mail, Phone, Globe } from "lucide-react"

const suppliers = [
  {
    id: "SUP-001",
    name: "TechSource Global",
    contact: "John Smith",
    email: "john@techsource.com",
    phone: "+1 (555) 123-4567",
    country: "United States",
    status: "Active",
    products: 24,
  },
  {
    id: "SUP-002",
    name: "CloudWare Solutions",
    contact: "Sarah Johnson",
    email: "sarah@cloudware.io",
    phone: "+1 (555) 234-5678",
    country: "Canada",
    status: "Active",
    products: 18,
  },
  {
    id: "SUP-003",
    name: "SecureTech Ltd",
    contact: "Michael Brown",
    email: "m.brown@securetech.co.uk",
    phone: "+44 20 7123 4567",
    country: "United Kingdom",
    status: "Active",
    products: 12,
  },
  {
    id: "SUP-004",
    name: "DataFlow Systems",
    contact: "Emily Chen",
    email: "emily@dataflow.de",
    phone: "+49 30 1234567",
    country: "Germany",
    status: "Inactive",
    products: 8,
  },
  {
    id: "SUP-005",
    name: "InnovateTech Asia",
    contact: "Yuki Tanaka",
    email: "yuki@innovatetech.jp",
    phone: "+81 3 1234 5678",
    country: "Japan",
    status: "Active",
    products: 31,
  },
]

export default function SuppliersPage() {
  return (
    <div className="p-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pt-7">
    <section aria-label="Suppliers">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-gray-50">
            Suppliers
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your supplier relationships
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            type="search"
            placeholder="Search suppliers..."
            className="w-full sm:w-64 [&>input]:py-1.5"
          />
          <Button className="gap-2 py-1.5">
            <Plus className="size-4" />
            Add Supplier
          </Button>
        </div>
      </div>

      <TableRoot className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Supplier</TableHeaderCell>
              <TableHeaderCell>Contact</TableHeaderCell>
              <TableHeaderCell>Country</TableHeaderCell>
              <TableHeaderCell>Products</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {suppliers.map((supplier) => (
              <TableRow key={supplier.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800">
                      <Building2 className="size-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-gray-50">
                        {supplier.name}
                      </p>
                      <p className="text-sm text-gray-500">{supplier.id}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-50">
                      {supplier.contact}
                    </p>
                    <div className="mt-1 flex items-center gap-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Mail className="size-3" />
                        {supplier.email}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Globe className="size-4 text-gray-400" />
                    {supplier.country}
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-medium">{supplier.products}</span>
                  <span className="text-gray-500"> items</span>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={supplier.status === "Active" ? "success" : "neutral"}
                    className="rounded-full"
                  >
                    {supplier.status}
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
