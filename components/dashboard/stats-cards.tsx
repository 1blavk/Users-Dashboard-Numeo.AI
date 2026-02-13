"use client"

import React from "react"
import { Users, UserCheck, UserX, Shield } from "lucide-react"
import type { User } from "@/lib/types"

interface StatsCardsProps {
  users: User[]
  filteredCount: number
}

function StatsCardInner({ icon: Icon, label, value, accent }: {
  icon: React.ElementType
  label: string
  value: string | number
  accent: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3.5 sm:gap-4 sm:p-5">
      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:h-11 sm:w-11 ${accent}`}>
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground sm:text-sm">{label}</p>
        <p className="text-xl font-semibold tracking-tight text-card-foreground sm:text-2xl">{value}</p>
      </div>
    </div>
  )
}

const StatsCard = React.memo(StatsCardInner)

export const StatsCards = React.memo(function StatsCards({ users, filteredCount }: StatsCardsProps) {
  const totalUsers = users.length
  const activeUsers = users.filter((u) => u.status === "active").length
  const inactiveUsers = totalUsers - activeUsers
  const adminCount = users.filter((u) => u.role === "admin").length

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
      <StatsCard
        icon={Users}
        label="Total Users"
        value={totalUsers.toLocaleString()}
        accent="bg-primary/10 text-primary"
      />
      <StatsCard
        icon={UserCheck}
        label="Active"
        value={activeUsers.toLocaleString()}
        accent="bg-success/10 text-success"
      />
      <StatsCard
        icon={UserX}
        label="Inactive"
        value={inactiveUsers.toLocaleString()}
        accent="bg-destructive/10 text-destructive"
      />
      <StatsCard
        icon={Shield}
        label="Admins"
        value={adminCount.toLocaleString()}
        accent="bg-warning/10 text-warning"
      />
    </div>
  )
})
