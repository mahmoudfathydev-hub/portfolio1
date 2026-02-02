import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "./badge"

interface SectionHeadingProps {
  title: string
  subtitle?: string
  badge?: string
  className?: string
  centered?: boolean
}

const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ title, subtitle, badge, className, centered = true }, ref) => {
    const titleParts = title.split(/(<span>.*?<\/span>)/)
    
    return (
      <div 
        ref={ref}
        className={cn(
          "mb-16",
          centered && "text-center",
          className
        )}
      >
        {badge && (
          <Badge className="mb-6 bg-purple-600/20 text-purple-400 border-purple-600/50 px-4 py-2">
            {badge}
          </Badge>
        )}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {titleParts.map((part, index) => {
            if (part.includes('<span>')) {
              const content = part.replace(/<\/?span>/g, '')
              return <span key={index} className="text-purple-500">{content}</span>
            }
            return part
          })}
        </h2>
        {subtitle && (
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    )
  }
)
SectionHeading.displayName = "SectionHeading"

export { SectionHeading }
