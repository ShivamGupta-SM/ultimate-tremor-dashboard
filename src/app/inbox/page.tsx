"use client"
import { Badge } from "@/components/Badge"
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { cx } from "@/lib/utils"
import { Mail, MailOpen, Star, Trash2, Archive, Reply, Forward } from "lucide-react"

const messages = [
  {
    id: 1,
    from: "John Smith",
    email: "john.smith@example.com",
    subject: "Q4 Sales Report Review",
    preview: "Hi team, I've attached the Q4 sales report for your review. Please take a look and let me know if you have any questions...",
    date: "2 hours ago",
    unread: true,
    starred: true,
  },
  {
    id: 2,
    from: "Sarah Johnson",
    email: "sarah.j@example.com",
    subject: "New Product Launch - Marketing Materials",
    preview: "The marketing materials for the new product launch are ready. I've uploaded them to the shared drive...",
    date: "5 hours ago",
    unread: true,
    starred: false,
  },
  {
    id: 3,
    from: "Tech Support",
    email: "support@example.com",
    subject: "Your ticket #12345 has been resolved",
    preview: "Your support ticket regarding the dashboard loading issue has been resolved. Please let us know if you need further assistance...",
    date: "1 day ago",
    unread: false,
    starred: false,
  },
  {
    id: 4,
    from: "HR Department",
    email: "hr@example.com",
    subject: "Holiday Schedule 2025",
    preview: "Please find attached the holiday schedule for 2025. Make sure to plan your time off accordingly...",
    date: "2 days ago",
    unread: false,
    starred: true,
  },
  {
    id: 5,
    from: "Finance Team",
    email: "finance@example.com",
    subject: "Invoice #INV-2024-789 Payment Confirmation",
    preview: "We have received your payment for invoice #INV-2024-789. Thank you for your prompt payment...",
    date: "3 days ago",
    unread: false,
    starred: false,
  },
]

export default function InboxPage() {
  return (
    <div className="p-4 sm:px-6 sm:pb-10 sm:pt-10 lg:px-10 lg:pt-7">
    <section aria-label="Inbox">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-900 sm:text-xl dark:text-gray-50">
            Inbox
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            You have 2 unread messages
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Input
            type="search"
            placeholder="Search messages..."
            className="w-full sm:w-64 [&>input]:py-1.5"
          />
          <Button variant="secondary" className="gap-2 py-1.5">
            <Archive className="size-4" />
            <span className="hidden sm:inline">Archive</span>
          </Button>
        </div>
      </div>

      <div className="mt-6 divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-gray-950">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cx(
              "flex cursor-pointer items-start gap-4 p-4 transition hover:bg-gray-50 dark:hover:bg-gray-900",
              message.unread && "bg-blue-50/50 dark:bg-blue-950/20"
            )}
          >
            <div className="mt-1 flex shrink-0 items-center gap-2">
              {message.unread ? (
                <Mail className="size-5 text-blue-500" />
              ) : (
                <MailOpen className="size-5 text-gray-400" />
              )}
              <button className="text-gray-400 hover:text-yellow-500">
                <Star
                  className={cx(
                    "size-4",
                    message.starred && "fill-yellow-400 text-yellow-400"
                  )}
                />
              </button>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-4">
                <p
                  className={cx(
                    "truncate text-sm",
                    message.unread
                      ? "font-semibold text-gray-900 dark:text-gray-50"
                      : "font-medium text-gray-700 dark:text-gray-300"
                  )}
                >
                  {message.from}
                </p>
                <span className="shrink-0 text-xs text-gray-500 dark:text-gray-400">
                  {message.date}
                </span>
              </div>
              <p
                className={cx(
                  "mt-0.5 truncate text-sm",
                  message.unread
                    ? "font-medium text-gray-900 dark:text-gray-50"
                    : "text-gray-600 dark:text-gray-400"
                )}
              >
                {message.subject}
              </p>
              <p className="mt-1 truncate text-sm text-gray-500 dark:text-gray-400">
                {message.preview}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800">
                <Reply className="size-4" />
              </button>
              <button className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800">
                <Forward className="size-4" />
              </button>
              <button className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-red-500 dark:hover:bg-gray-800">
                <Trash2 className="size-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  )
}
