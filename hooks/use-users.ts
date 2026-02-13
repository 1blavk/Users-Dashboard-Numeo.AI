"use client"

import { useState, useMemo, useCallback, useRef, useEffect, useTransition } from "react"
import { generateUsers } from "@/lib/generate-users"
import type {
  User,
  SortConfig,
  SortDirection,
  SortField,
  FilterConfig,
  UserStatus,
  UserRole,
} from "@/lib/types"

/**
 * Intentionally expensive score computation per user.
 * Simulates a real-world derived metric calculation.
 */
function computeExpensiveScore(user: User): number {
  let score = 0
  const nameHash = user.name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)

  // Intentionally heavy: prime sieve-like computation
  for (let i = 2; i < 200; i++) {
    let isPrime = true
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false
        break
      }
    }
    if (isPrime) {
      score += (nameHash * i + user.age) % 100
    }
  }

  const roleMultiplier: Record<UserRole, number> = {
    admin: 1.5,
    manager: 1.3,
    developer: 1.2,
    editor: 1.1,
    viewer: 1.0,
  }

  score = Math.round((score * roleMultiplier[user.role]) / 10)
  return Math.min(Math.max(score, 0), 100)
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sort, setSort] = useState<SortConfig>({ field: "name", direction: "asc" })
  const [filters, setFilters] = useState<FilterConfig>({
    search: "",
    status: "all",
    role: "all",
  })

  const [isFiltering, startTransition] = useTransition()
  const scoreCache = useRef<Map<string, number>>(new Map())

  // Load users on mount (simulated async)
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const data = generateUsers(10000)
        setUsers(data)
        setIsLoading(false)
      } catch {
        setError("Failed to load user data. Please try refreshing.")
        setIsLoading(false)
      }
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  // Get cached or compute expensive score
  const getScore = useCallback((user: User): number => {
    const cached = scoreCache.current.get(user.id)
    if (cached !== undefined) return cached
    const score = computeExpensiveScore(user)
    scoreCache.current.set(user.id, score)
    return score
  }, [])

  // Filtered + sorted users with memoization
  const processedUsers = useMemo(() => {
    let result = users

    // Apply filters
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(searchLower) ||
          user.email.toLowerCase().includes(searchLower) ||
          user.id.toLowerCase().includes(searchLower)
      )
    }

    if (filters.status !== "all") {
      result = result.filter((user) => user.status === filters.status)
    }

    if (filters.role !== "all") {
      result = result.filter((user) => user.role === filters.role)
    }

    // Apply sort
    result = [...result].sort((a, b) => {
      const dir = sort.direction === "asc" ? 1 : -1
      switch (sort.field) {
        case "name":
          return dir * a.name.localeCompare(b.name)
        case "email":
          return dir * a.email.localeCompare(b.email)
        case "age":
          return dir * (a.age - b.age)
        default:
          return 0
      }
    })

    return result
  }, [users, filters, sort])

  const handleSort = useCallback(
    (field: SortField) => {
      setSort((prev) => ({
        field,
        direction:
          prev.field === field && prev.direction === "asc" ? "desc" : "asc",
      }))
    },
    []
  )

  const handleSearch = useCallback((value: string) => {
    startTransition(() => {
      setFilters((prev) => ({ ...prev, search: value }))
    })
  }, [startTransition])

  const handleStatusFilter = useCallback((value: UserStatus | "all") => {
    startTransition(() => {
      setFilters((prev) => ({ ...prev, status: value }))
    })
  }, [startTransition])

  const handleRoleFilter = useCallback((value: UserRole | "all") => {
    startTransition(() => {
      setFilters((prev) => ({ ...prev, role: value }))
    })
  }, [startTransition])

  // Optimistic update with simulated failure
  const updateUser = useCallback(
    async (updatedUser: User): Promise<boolean> => {
      const prevUsers = [...users]

      // Optimistic update
      setUsers((current) =>
        current.map((u) => (u.id === updatedUser.id ? updatedUser : u))
      )

      // Clear score cache for updated user
      scoreCache.current.delete(updatedUser.id)

      // Simulate network delay + random failure (25% chance)
      return new Promise((resolve) => {
        setTimeout(() => {
          const shouldFail = Math.random() < 0.25
          if (shouldFail) {
            // Rollback
            setUsers(prevUsers)
            resolve(false)
          } else {
            resolve(true)
          }
        }, 600 + Math.random() * 800)
      })
    },
    [users]
  )

  return {
    users: processedUsers,
    allUsers: users,
    isLoading,
    isFiltering,
    error,
    sort,
    filters,
    getScore,
    handleSort,
    handleSearch,
    handleStatusFilter,
    handleRoleFilter,
    updateUser,
  }
}
