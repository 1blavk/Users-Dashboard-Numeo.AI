"use client"

import { useState, useCallback } from "react"
import { useUsers } from "@/hooks/use-users"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { FiltersToolbar } from "@/components/dashboard/filters-toolbar"
import { UsersTable } from "@/components/dashboard/users-table"
import { UserDetailModal } from "@/components/dashboard/user-detail-modal"
import { LoadingSkeleton } from "@/components/dashboard/loading-skeleton"
import { ErrorState } from "@/components/dashboard/error-state"
import type { User } from "@/lib/types"

export default function Page() {
  const {
    users,
    allUsers,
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
  } = useUsers()

  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleRowClick = useCallback((user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }, [])

  const handleModalClose = useCallback((open: boolean) => {
    setIsModalOpen(open)
    if (!open) {
      setSelectedUser(null)
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold tracking-tight text-foreground sm:text-2xl">
              Users Dashboard
            </h1>
            <p className="mt-0.5 hidden text-sm text-muted-foreground sm:block">
              Manage and monitor your user base
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 rounded-lg bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground sm:px-3">
            <span className="h-2 w-2 rounded-full bg-success" />
            Live
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {error ? (
          <ErrorState message={error} />
        ) : isLoading ? (
          <LoadingSkeleton />
        ) : (
          <div className="flex flex-col gap-6">
            <StatsCards users={allUsers} filteredCount={users.length} />

            <FiltersToolbar
              filters={filters}
              onSearch={handleSearch}
              onStatusFilter={handleStatusFilter}
              onRoleFilter={handleRoleFilter}
              resultCount={users.length}
              totalCount={allUsers.length}
            />

            <UsersTable
              users={users}
              sort={sort}
              onSort={handleSort}
              onRowClick={handleRowClick}
              getScore={getScore}
              isFiltering={isFiltering}
            />
          </div>
        )}
      </main>

      <UserDetailModal
        user={selectedUser}
        open={isModalOpen}
        onOpenChange={handleModalClose}
        onSave={updateUser}
      />
    </div>
  )
}
