import type { Metadata } from "next"
import localFont from "next/font/local"
import { ThemeProvider } from "next-themes"
import { NuqsAdapter } from "nuqs/adapters/next/app"
import { QueryProvider } from "@/lib/query-client"
import "./globals.css"
import { siteConfig } from "./siteConfig"

const geistSans = localFont({
	src: "./fonts/GeistVF.woff",
	variable: "--font-geist-sans",
	weight: "100 900",
})
const geistMono = localFont({
	src: "./fonts/GeistMonoVF.woff",
	variable: "--font-geist-mono",
	weight: "100 900",
})

export const metadata: Metadata = {
	metadataBase: new URL("https://dashboard.tremor.so"),
	title: siteConfig.name,
	description: siteConfig.description,
	keywords: ["Dashboard", "Data Visualization", "Software", "SaaS"],
	authors: [
		{
			name: "Innovex Systems",
			url: "https://dashboard.tremor.so",
		},
	],
	creator: "Innovex Systems",
	openGraph: {
		type: "website",
		locale: "en_US",
		url: siteConfig.url,
		title: siteConfig.name,
		description: siteConfig.description,
		siteName: siteConfig.name,
	},
	twitter: {
		card: "summary_large_image",
		title: siteConfig.name,
		description: siteConfig.description,
		creator: "@innovexsystems",
	},
	icons: {
		icon: "/favicon.ico",
	},
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className="h-full" suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} h-full bg-white antialiased dark:bg-gray-950`}
			>
				<ThemeProvider defaultTheme="system" disableTransitionOnChange attribute="class">
					<QueryProvider>
						<NuqsAdapter>{children}</NuqsAdapter>
					</QueryProvider>
				</ThemeProvider>
			</body>
		</html>
	)
}
