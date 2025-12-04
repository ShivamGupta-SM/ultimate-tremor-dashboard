import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
	// Configure to point to your backend auth server
	// For local development with dummy auth, use window.location.origin
	// For production, use your actual backend URL
	baseURL: process.env.NEXT_PUBLIC_AUTH_URL || (typeof window !== "undefined" ? window.location.origin : "http://localhost:3015"),
})

// Export commonly used hooks and methods
export const {
	useSession,
	signIn,
	signUp,
	signOut,
	useListSessions,
} = authClient
