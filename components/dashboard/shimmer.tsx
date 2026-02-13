import { cn } from "@/lib/utils"

interface ShimmerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "shimmer" | "pulse"
}

export function Shimmer({ className, variant = "shimmer", ...props }: ShimmerProps) {
  return (
    <div
      className={cn(
        "rounded-md",
        variant === "shimmer" ? "skeleton-shimmer" : "skeleton-pulse bg-muted",
        className
      )}
      {...props}
    />
  )
}
