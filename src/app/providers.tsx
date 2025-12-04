"use client"

import { ThemeProvider } from "next-themes"
import { NuqsAdapter } from "nuqs/adapters/next/app"
import type { ReactNode } from "react"
import { Toaster } from "sonner"
import { QueryProvider } from "@/lib/query-client"

export function Providers({ children }: { children: ReactNode }) {
	return (
		<ThemeProvider defaultTheme="system" disableTransitionOnChange attribute="class">
			<QueryProvider>
				<NuqsAdapter>
					{children}
					<Toaster />
				</NuqsAdapter>
			</QueryProvider>
		</ThemeProvider>
	)
}
