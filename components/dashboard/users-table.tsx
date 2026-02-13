"use client"

import React, { useCallback, useRef, useMemo, useState, useEffect } from "react"
import { FixedSizeList as List, ListChildComponentProps } from "react-window"
import { ArrowUpDown, ArrowUp, ArrowDown, Inbox } from "lucide-react"
import { UserRow } from "./user-row"
import { TableLoadingOverlay } from "./table-loading-overlay"
import type { User, SortConfig, SortField } from "@/lib/types"

interface UsersTableProps {
  users: User[]
  sort: SortConfig
  onSort: (field: SortField) => void
  onRowClick: (user: User) => void
  getScore: (user: User) => number
  isFiltering?: boolean
}

interface RowItemData {
  users: User[]
  onRowClick: (user: User) => void
  getScore: (user: User) => number
  isMobile: boolean
}

const DESKTOP_ROW_HEIGHT = 56
const MOBILE_ROW_HEIGHT = 88

function SortIcon({ field, sort }: { field: SortField; sort: SortConfig }) {
  if (sort.field !== field)
    return <ArrowUpDown className="ml-1 h-3.5 w-3.5 text-muted-foreground/50" />
  return sort.direction === "asc" ? (
    <ArrowUp className="ml-1 h-3.5 w-3.5 text-primary" />
  ) : (
    <ArrowDown className="ml-1 h-3.5 w-3.5 text-primary" />
  )
}

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
    setIsMobile(mql.matches)
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mql.addEventListener("change", handler)
    return () => mql.removeEventListener("change", handler)
  }, [breakpoint])
  return isMobile
}

/**
 * Compute the list height to fill available viewport space.
 * On desktop: clamp between 400-720px for a contained look.
 * On mobile: use nearly full available space so the list feels
 * like part of the main page scroll, not a trapped inner-scroll region.
 */
function useListHeight(
  containerRef: React.RefObject<HTMLDivElement | null>,
  isMobile: boolean
) {
  const [height, setHeight] = useState(600)

  useEffect(() => {
    function measure() {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const available = window.innerHeight - rect.top - 24

      if (isMobile) {
        // On mobile give the list almost all remaining space (footer ~40px)
        setHeight(Math.max(320, available - 40))
      } else {
        setHeight(Math.max(400, Math.min(720, available - 48)))
      }
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [containerRef, isMobile])

  return height
}

/**
 * Row renderer -- top-level so react-window keeps a stable reference.
 */
const RowRenderer = React.memo(function RowRenderer({
  index,
  style,
  data,
}: ListChildComponentProps<RowItemData>) {
  const { users, onRowClick, getScore, isMobile } = data
  const user = users[index]
  return (
    <UserRow
      user={user}
      style={style}
      onClick={onRowClick}
      getScore={getScore}
      isMobile={isMobile}
    />
  )
})

export const UsersTable = React.memo(function UsersTable({
  users,
  sort,
  onSort,
  onRowClick,
  getScore,
  isFiltering = false,
}: UsersTableProps) {
  const listRef = useRef<List>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()
  const rowHeight = isMobile ? MOBILE_ROW_HEIGHT : DESKTOP_ROW_HEIGHT
  const dynamicHeight = useListHeight(containerRef, isMobile)

  // Show as many rows as space allows
  const listHeight = Math.min(users.length * rowHeight, dynamicHeight)

  const itemData = useMemo<RowItemData>(
    () => ({ users, onRowClick, getScore, isMobile }),
    [users, onRowClick, getScore, isMobile]
  )

  // Reset scroll position when filter results change
  useEffect(() => {
    listRef.current?.scrollTo(0)
  }, [users.length])

  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-card px-4 py-14 sm:py-20">
        <Inbox className="h-10 w-10 text-muted-foreground/40 sm:h-12 sm:w-12" />
        <h3 className="mt-4 text-balance text-center text-base font-medium text-foreground sm:text-lg">
          No users found
        </h3>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      {isFiltering && <TableLoadingOverlay message="Filtering users..." />}

      {/* ========= Desktop column headers (md+) ========= */}
      <div
        className="hidden items-center border-b border-border bg-muted/40 px-4 py-3 md:flex"
        role="row"
      >
        <div className="min-w-0 flex-[2.5]" role="columnheader">
          <button
            className="inline-flex items-center text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            onClick={() => onSort("name")}
            aria-label="Sort by name"
          >
            User <SortIcon field="name" sort={sort} />
          </button>
        </div>
        <div className="w-14 shrink-0 text-center md:w-16 lg:w-20" role="columnheader">
          <button
            className="inline-flex items-center text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            onClick={() => onSort("age")}
            aria-label="Sort by age"
          >
            Age <SortIcon field="age" sort={sort} />
          </button>
        </div>
        <div className="w-20 shrink-0 text-center lg:w-24" role="columnheader">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Status
          </span>
        </div>
        <div className="hidden w-20 shrink-0 text-center lg:block lg:w-24" role="columnheader">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Role
          </span>
        </div>
        <div className="w-12 shrink-0 text-right md:w-14 lg:w-16" role="columnheader">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Score
          </span>
        </div>
      </div>

      {/* ========= Mobile sort bar (< md) ========= */}
      <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2.5 md:hidden">
        <span className="text-xs font-medium text-muted-foreground">Sort:</span>
        {(["name", "age"] as SortField[]).map((field) => (
          <button
            key={field}
            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium transition-colors ${
              sort.field === field
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
            onClick={() => onSort(field)}
            aria-label={`Sort by ${field}`}
          >
            <span className="capitalize">{field}</span>
            {sort.field === field &&
              (sort.direction === "asc" ? (
                <ArrowUp className="ml-0.5 h-3 w-3" />
              ) : (
                <ArrowDown className="ml-0.5 h-3 w-3" />
              ))}
          </button>
        ))}
        <span className="ml-auto text-xs tabular-nums text-muted-foreground">
          {users.length.toLocaleString()} rows
        </span>
      </div>

      {/* ========= Virtualized list ========= */}
      <div ref={containerRef} role="rowgroup">
        <List
          ref={listRef}
          height={listHeight}
          itemCount={users.length}
          itemSize={rowHeight}
          itemData={itemData}
          width="100%"
          overscanCount={isMobile ? 10 : 20}
          style={{ willChange: "transform" }}
        >
          {RowRenderer}
        </List>
      </div>

      {/* ========= Footer ========= */}
      <div className="flex items-center justify-between border-t border-border bg-muted/30 px-3 py-2 sm:px-4">
        <span className="text-xs tabular-nums text-muted-foreground">
          {users.length.toLocaleString()} total rows
        </span>
        {users.length * rowHeight > listHeight && (
          <span className="text-xs text-muted-foreground">Scroll for more</span>
        )}
      </div>
    </div>
  )
})
