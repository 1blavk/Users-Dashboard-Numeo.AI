"use client"

import { Loader2 } from "lucide-react"

interface TableLoadingOverlayProps {
  message?: string
}

export function TableLoadingOverlay({ message = "Updating results..." }: TableLoadingOverlayProps) {
  return (
    <div className="table-loading-overlay" role="status" aria-live="polite">
      <div className="flex items-center gap-2.5 rounded-lg border border-border bg-card px-4 py-2.5 shadow-md">
        <Loader2 className="h-4 w-4 animate-spin text-primary" />
        <span className="text-sm font-medium text-foreground">{message}</span>
      </div>
    </div>
  )
}
