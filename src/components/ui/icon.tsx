import * as React from "react"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface IconProps {
  icon: LucideIcon
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
  color?: string
}

const Icon = ({ icon: IconComponent, size = "md", className, color = "currentColor" }: IconProps) => {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
    xl: "w-8 h-8"
  }

  return (
    <IconComponent 
      className={cn(sizeClasses[size], className)}
      color={color}
    />
  )
}

export { Icon }
