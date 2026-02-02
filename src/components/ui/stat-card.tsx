import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "./card"

interface StatCardProps {
  number: string
  label: string
  description?: string
  className?: string
  aosDelay?: number
}

const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ number, label, description, className, aosDelay = 0 }, ref) => {
    return (
      <Card 
        ref={ref}
        className={cn(
          "bg-gray-900/50 border-gray-700 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105",
          className
        )}
        data-aos="fade-up"
        data-aos-delay={aosDelay}
      >
        <CardContent className="p-8 text-center">
          <div className="text-4xl md:text-5xl font-bold text-purple-500 mb-2">
            {number}
          </div>
          <div className="text-xl font-semibold text-white mb-2">
            {label}
          </div>
          {description && (
            <div className="text-gray-400 text-sm">
              {description}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }
)
StatCard.displayName = "StatCard"

export { StatCard }
