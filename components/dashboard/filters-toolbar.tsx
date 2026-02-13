"use client"

import React, { useState, useEffect } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { useDebounce } from "@/hooks/use-debounce"
import type { UserStatus, UserRole, FilterConfig } from "@/lib/types"

interface FiltersToolbarProps {
  filters: FilterConfig
  onSearch: (value: string) => void
  onStatusFilter: (value: UserStatus | "all") => void
  onRoleFilter: (value: UserRole | "all") => void
  resultCount: number
  totalCount: number
}

export const FiltersToolbar = React.memo(function FiltersToolbar({
  filters,
  onSearch,
  onStatusFilter,
  onRoleFilter,
  resultCount,
  totalCount,
}: FiltersToolbarProps) {
  const [searchInput, setSearchInput] = useState(filters.search)
  const debouncedSearch = useDebounce(searchInput, 400)

  useEffect(() => {
    onSearch(debouncedSearch)
  }, [debouncedSearch, onSearch])

  const hasActiveFilters =
    filters.search !== "" || filters.status !== "all" || filters.role !== "all"

  const clearFilters = () => {
    setSearchInput("")
    onSearch("")
    onStatusFilter("all")
    onRoleFilter("all")
  }

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      {/* Search row */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name, email, or ID..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="pl-9 sm:max-w-sm"
          aria-label="Search users"
        />
        {searchInput && (
          <button
            onClick={() => setSearchInput("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Filters + count row */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <Select value={filters.status} onValueChange={(v) => onStatusFilter(v as UserStatus | "all")}>
          <SelectTrigger className="w-[calc(50%-4px)] sm:w-[140px]" aria-label="Filter by status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filters.role} onValueChange={(v) => onRoleFilter(v as UserRole | "all")}>
          <SelectTrigger className="w-[calc(50%-4px)] sm:w-[140px]" aria-label="Filter by role">
            <SelectValue placeholder="Role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="manager">Manager</SelectItem>
            <SelectItem value="developer">Developer</SelectItem>
            <SelectItem value="editor">Editor</SelectItem>
            <SelectItem value="viewer">Viewer</SelectItem>
          </SelectContent>
        </Select>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-muted-foreground">
            <X className="mr-1 h-3.5 w-3.5" />
            Clear
          </Button>
        )}

        <p className="ml-auto shrink-0 text-xs text-muted-foreground sm:text-sm">
          {resultCount === totalCount
            ? `${totalCount.toLocaleString()} users`
            : `${resultCount.toLocaleString()} of ${totalCount.toLocaleString()} users`}
        </p>
      </div>
    </div>
  )
})
