"use client"

import { Shimmer } from "./shimmer"

function StatCardSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3.5 sm:gap-4 sm:p-5">
      <Shimmer className="h-9 w-9 shrink-0 rounded-lg sm:h-11 sm:w-11" />
      <div className="flex flex-col gap-2">
        <Shimmer className="h-3 w-14 rounded sm:w-16" />
        <Shimmer className="h-5 w-12 rounded sm:h-7 sm:w-14" variant="pulse" />
      </div>
    </div>
  )
}

/** Desktop row skeleton -- mirrors the flex layout of a real desktop row */
function DesktopRowSkeleton({ index }: { index: number }) {
  const nameWidths = ["w-28", "w-36", "w-32", "w-24", "w-40", "w-20", "w-28", "w-36", "w-32", "w-24"]
  const emailWidths = ["w-40", "w-44", "w-36", "w-48", "w-40", "w-32", "w-44", "w-36", "w-40", "w-48"]
  const nameW = nameWidths[index % nameWidths.length]
  const emailW = emailWidths[index % emailWidths.length]

  return (
    <div className="flex items-center border-b border-border/60 px-4 py-3.5">
      {/* Avatar + name/email */}
      <div className="flex min-w-0 flex-[2.5] items-center gap-3">
        <Shimmer className="h-8 w-8 shrink-0 rounded-full" />
        <div className="flex min-w-0 flex-col gap-1.5">
          <Shimmer className={`h-3.5 ${nameW} rounded`} />
          <Shimmer className={`h-3 ${emailW} rounded`} variant="pulse" />
        </div>
      </div>
      {/* Age */}
      <div className="w-14 shrink-0 text-center md:w-16 lg:w-20">
        <Shimmer className="mx-auto h-4 w-8 rounded" variant="pulse" />
      </div>
      {/* Status */}
      <div className="w-20 shrink-0 text-center lg:w-24">
        <Shimmer className="mx-auto h-5 w-14 rounded-full" />
      </div>
      {/* Role -- hidden on md, visible on lg */}
      <div className="hidden w-20 shrink-0 text-center lg:block lg:w-24">
        <Shimmer className="mx-auto h-4 w-16 rounded" variant="pulse" />
      </div>
      {/* Score */}
      <div className="w-12 shrink-0 text-right md:w-14 lg:w-16">
        <Shimmer className="ml-auto h-4 w-10 rounded" />
      </div>
    </div>
  )
}

/** Mobile card row skeleton -- mirrors the stacked mobile card layout */
function MobileRowSkeleton({ index }: { index: number }) {
  const nameWidths = ["w-24", "w-32", "w-28", "w-20", "w-36", "w-28", "w-24"]
  const emailWidths = ["w-36", "w-40", "w-32", "w-44", "w-36", "w-40", "w-32"]
  const nameW = nameWidths[index % nameWidths.length]
  const emailW = emailWidths[index % emailWidths.length]

  return (
    <div className="flex flex-col justify-center border-b border-border/60 px-3 py-3">
      {/* Top row */}
      <div className="flex items-center gap-2.5">
        <Shimmer className="h-8 w-8 shrink-0 rounded-full" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <Shimmer className={`h-3.5 ${nameW} rounded`} />
          <Shimmer className={`h-3 ${emailW} rounded`} variant="pulse" />
        </div>
        <Shimmer className="h-4 w-8 shrink-0 rounded" />
      </div>
      {/* Bottom row -- status/role/age chips */}
      <div className="mt-2 flex items-center gap-1.5 pl-[42px]">
        <Shimmer className="h-4 w-12 rounded-full" />
        <Shimmer className="h-4 w-14 rounded" variant="pulse" />
        <Shimmer className="h-4 w-10 rounded" variant="pulse" />
      </div>
    </div>
  )
}

export function LoadingSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      role="status"
      aria-label="Loading dashboard content"
      aria-live="polite"
    >
      <span className="sr-only">Loading users dashboard. Please wait.</span>

      {/* ===== Stats skeleton: 1 col mobile, 2 col sm, 4 col lg ===== */}
      <div className="skeleton-stagger grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
        <StatCardSkeleton />
      </div>

      {/* ===== Filters skeleton ===== */}
      <div className="flex flex-col gap-3">
        {/* Search */}
        <Shimmer className="h-10 w-full rounded-md sm:max-w-sm" />
        {/* Filter row */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Shimmer className="h-10 w-[calc(50%-4px)] rounded-md sm:w-[140px]" variant="pulse" />
          <Shimmer className="h-10 w-[calc(50%-4px)] rounded-md sm:w-[140px]" variant="pulse" />
          <Shimmer className="ml-auto hidden h-4 w-20 rounded sm:block" />
        </div>
      </div>

      {/* ===== Table skeleton ===== */}
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
        {/* Desktop header (hidden on mobile) */}
        <div className="hidden items-center border-b border-border bg-muted/40 px-4 py-3 md:flex">
          <div className="min-w-0 flex-[2.5]">
            <Shimmer className="h-3 w-12 rounded" variant="pulse" />
          </div>
          <div className="w-14 shrink-0 text-center md:w-16 lg:w-20">
            <Shimmer className="mx-auto h-3 w-8 rounded" variant="pulse" />
          </div>
          <div className="w-20 shrink-0 text-center lg:w-24">
            <Shimmer className="mx-auto h-3 w-12 rounded" variant="pulse" />
          </div>
          <div className="hidden w-20 shrink-0 text-center lg:block lg:w-24">
            <Shimmer className="mx-auto h-3 w-10 rounded" variant="pulse" />
          </div>
          <div className="w-12 shrink-0 text-right md:w-14 lg:w-16">
            <Shimmer className="ml-auto h-3 w-10 rounded" variant="pulse" />
          </div>
        </div>

        {/* Mobile sort bar skeleton */}
        <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-3 py-2.5 md:hidden">
          <Shimmer className="h-3 w-8 rounded" variant="pulse" />
          <Shimmer className="h-6 w-14 rounded-md" />
          <Shimmer className="h-6 w-12 rounded-md" />
          <Shimmer className="ml-auto h-3 w-16 rounded" variant="pulse" />
        </div>

        {/* Desktop rows (hidden on mobile) */}
        <div className="skeleton-stagger hidden md:block">
          {Array.from({ length: 10 }).map((_, i) => (
            <DesktopRowSkeleton key={i} index={i} />
          ))}
        </div>

        {/* Mobile rows (hidden on desktop) */}
        <div className="skeleton-stagger md:hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <MobileRowSkeleton key={i} index={i} />
          ))}
        </div>

        {/* Footer skeleton */}
        <div className="flex items-center justify-between border-t border-border bg-muted/30 px-3 py-2 sm:px-4">
          <Shimmer className="h-3 w-20 rounded" variant="pulse" />
          <Shimmer className="h-3 w-24 rounded" variant="pulse" />
        </div>
      </div>
    </div>
  )
}
