"use client"

import React, { useMemo } from "react"
import { Badge } from "@/components/ui/badge"
import type { User } from "@/lib/types"

interface UserRowProps {
  user: User
  style: React.CSSProperties
  onClick: (user: User) => void
  getScore: (user: User) => number
  isMobile: boolean
}

const statusClasses: Record<string, string> = {
  active: "bg-success/15 text-success hover:bg-success/20 border-success/20",
  inactive: "bg-muted text-muted-foreground hover:bg-muted",
}

function UserRowInner({ user, style, onClick, getScore, isMobile }: UserRowProps) {
  const score = useMemo(() => getScore(user), [getScore, user])

  const scoreColor = useMemo(() => {
    if (score >= 70) return "text-success"
    if (score >= 40) return "text-warning"
    return "text-destructive"
  }, [score])

  const initials = useMemo(
    () =>
      user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2),
    [user.name]
  )

  const handleClick = () => onClick(user)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onClick(user)
    }
  }

  /* ===== Mobile card layout ===== */
  if (isMobile) {
    return (
      <div
        style={style}
        className="flex cursor-pointer flex-col justify-center border-b border-border/60 px-3 py-2 transition-colors duration-100 active:bg-muted/60"
        onClick={handleClick}
        role="row"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label={`View details for ${user.name}`}
      >
        {/* Top: avatar + name/email + score */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium leading-snug text-foreground">
              {user.name}
            </p>
            <p className="truncate text-xs leading-snug text-muted-foreground">
              {user.email}
            </p>
          </div>
          <span
            className={`shrink-0 font-mono text-sm font-semibold tabular-nums ${scoreColor}`}
          >
            {score}
          </span>
        </div>

        {/* Bottom: status + role + age chips */}
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 pl-[42px]">
          <Badge
            variant={user.status === "active" ? "default" : "secondary"}
            className={`${statusClasses[user.status]} text-[10px] px-1.5 py-0`}
          >
            {user.status}
          </Badge>
          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium capitalize text-muted-foreground">
            {user.role}
          </span>
          <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-muted-foreground">
            Age {user.age}
          </span>
        </div>
      </div>
    )
  }

  /* ===== Desktop table row ===== */
  return (
    <div
      style={style}
      className="flex cursor-pointer items-center border-b border-border/60 px-4 transition-colors duration-100 hover:bg-muted/50"
      onClick={handleClick}
      role="row"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`View details for ${user.name}`}
    >
      {/* Name + Email */}
      <div className="flex min-w-0 flex-[2.5] items-center gap-3" role="cell">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium leading-snug text-foreground">
            {user.name}
          </p>
          <p className="truncate text-xs leading-snug text-muted-foreground">
            {user.email}
          </p>
        </div>
      </div>

      {/* Age */}
      <div className="w-14 shrink-0 text-center md:w-16 lg:w-20" role="cell">
        <span className="text-sm tabular-nums text-foreground">{user.age}</span>
      </div>

      {/* Status */}
      <div className="w-20 shrink-0 text-center lg:w-24" role="cell">
        <Badge
          variant={user.status === "active" ? "default" : "secondary"}
          className={statusClasses[user.status]}
        >
          {user.status}
        </Badge>
      </div>

      {/* Role -- visible on lg */}
      <div className="hidden w-20 shrink-0 text-center lg:block lg:w-24" role="cell">
        <span className="text-sm capitalize text-foreground">{user.role}</span>
      </div>

      {/* Score */}
      <div className="w-12 shrink-0 text-right md:w-14 lg:w-16" role="cell">
        <span className={`font-mono text-sm font-medium tabular-nums ${scoreColor}`}>
          {score}
        </span>
      </div>
    </div>
  )
}

export const UserRow = React.memo(UserRowInner, (prev, next) => {
  return (
    prev.user === next.user &&
    prev.style.top === next.style.top &&
    prev.style.height === next.style.height &&
    prev.onClick === next.onClick &&
    prev.getScore === next.getScore &&
    prev.isMobile === next.isMobile
  )
})
