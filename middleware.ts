import { getSessionCookie } from "better-auth/cookies"
import { type NextRequest, NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
	// Check cookie for optimistic redirects for protected routes
	// Use getSession in your RSC to protect a route via SSR or useSession client side
	const sessionCookie = getSessionCookie(request)

	if (!sessionCookie) {
		const redirectTo = request.nextUrl.pathname + request.nextUrl.search
		return NextResponse.redirect(
			new URL(`/login?redirectTo=${encodeURIComponent(redirectTo)}`, request.url)
		)
	}

	return NextResponse.next()
}

export const config = {
	// Protected routes - dashboard and settings require authentication
	matcher: [
		// Dashboard routes
		"/(dashboard)/:path*",
		"/overview/:path*",
		"/inbox/:path*",
		"/sales/:path*",
		"/products/:path*",
		"/quotes/:path*",
		"/analytics/:path*",
		"/organization/:path*",
		"/settings/:path*",
	],
}
