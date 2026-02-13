export type UserStatus = "active" | "inactive"

export type UserRole = "admin" | "editor" | "viewer" | "manager" | "developer"

export interface User {
  id: string
  name: string
  email: string
  age: number
  status: UserStatus
  role: UserRole
  createdAt: string
  /** Expensive derived score computed per row */
  score?: number
}

export type SortField = "name" | "email" | "age"
export type SortDirection = "asc" | "desc"

export interface SortConfig {
  field: SortField
  direction: SortDirection
}

export interface FilterConfig {
  search: string
  status: UserStatus | "all"
  role: UserRole | "all"
}
