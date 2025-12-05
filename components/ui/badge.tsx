import * as React from "react"

import { cn } from "@/lib/utils"

const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "secondary" | "outline" | "destructive"
  }
>(({ className, variant = "default", ...props }, ref) => {
  const variants = {
    default: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    secondary: "bg-zinc-800/50 text-zinc-300 border-zinc-700/50",
    outline: "bg-transparent text-zinc-400 border-zinc-700",
    destructive: "bg-red-500/10 text-red-400 border-red-500/20",
  }

  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
})
Badge.displayName = "Badge"

export { Badge }
