import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import api from "@/lib/axios"

/**
 * Example custom hooks using TanStack Query with Axios
 * These are templates - modify as needed for your API
 */

// ============================================
// Generic fetch hook
// ============================================
export function useFetch<T>(
	key: string | string[],
	url: string,
	options?: {
		enabled?: boolean
		staleTime?: number
		refetchOnWindowFocus?: boolean
	}
) {
	return useQuery<T>({
		queryKey: Array.isArray(key) ? key : [key],
		queryFn: async () => {
			const { data } = await api.get<T>(url)
			return data
		},
		...options,
	})
}

// ============================================
// Generic mutation hook
// ============================================
export function usePost<TData, TVariables>(url: string, options?: { invalidateKeys?: string[] }) {
	const queryClient = useQueryClient()

	return useMutation<TData, Error, TVariables>({
		mutationFn: async (variables) => {
			const { data } = await api.post<TData>(url, variables)
			return data
		},
		onSuccess: () => {
			// Invalidate queries after mutation
			options?.invalidateKeys?.forEach((key) => {
				queryClient.invalidateQueries({ queryKey: [key] })
			})
		},
	})
}

// ============================================
// Example: Users hooks
// ============================================
interface User {
	id: string
	name: string
	email: string
}

export function useUsers() {
	return useFetch<User[]>("users", "/users")
}

export function useUser(id: string) {
	return useFetch<User>(["user", id], `/users/${id}`, {
		enabled: !!id,
	})
}

export function useCreateUser() {
	return usePost<User, Omit<User, "id">>("/users", {
		invalidateKeys: ["users"],
	})
}

export function useUpdateUser(id: string) {
	const queryClient = useQueryClient()

	return useMutation<User, Error, Partial<User>>({
		mutationFn: async (updates) => {
			const { data } = await api.patch<User>(`/users/${id}`, updates)
			return data
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["users"] })
			queryClient.invalidateQueries({ queryKey: ["user", id] })
		},
	})
}

export function useDeleteUser() {
	const queryClient = useQueryClient()

	return useMutation<void, Error, string>({
		mutationFn: async (id) => {
			await api.delete(`/users/${id}`)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["users"] })
		},
	})
}
