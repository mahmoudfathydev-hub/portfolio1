import * as React from "react"
import { cn } from "@/lib/utils"

const Avatar = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & {
    src?: string
    alt?: string
    size?: "sm" | "md" | "lg"
  }
>(({ className, src, alt, size = "md", ...props }, ref) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16"
  }

  if (src) {
    return (
      <img
        ref={ref as React.RefObject<HTMLImageElement>}
        src={src}
        alt={alt || "Avatar"}
        className={cn(
          "rounded-full object-cover border-2 border-purple-600/30",
          sizeClasses[size],
          className
        )}
        {...props}
      />
    )
  }

  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-purple-600/20 text-purple-400 font-semibold",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {alt?.charAt(0)?.toUpperCase() || "U"}
    </span>
  )
})
Avatar.displayName = "Avatar"

export { Avatar }
