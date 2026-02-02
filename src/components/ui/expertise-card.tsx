import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "./card"
import { TechStack } from "./tech-stack"

interface ExpertiseCardProps {
  title: string
  description: string
  icon: string
  skills: string[]
  className?: string
  aosDelay?: number
}

const ExpertiseCard = React.forwardRef<HTMLDivElement, ExpertiseCardProps>(
  ({ title, description, icon, skills, className, aosDelay = 0 }, ref) => {
    return (
      <Card 
        ref={ref}
        className={cn(
          "bg-gray-800/50 border-gray-700 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 group",
          className
        )}
        data-aos="fade-up"
        data-aos-delay={aosDelay}
      >
        <CardHeader className="text-center pb-4">
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
          <CardTitle className="text-xl font-semibold text-white">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-300 mb-6 text-sm leading-relaxed">
            {description}
          </p>
          <TechStack technologies={skills} variant="compact" />
        </CardContent>
      </Card>
    )
  }
)
ExpertiseCard.displayName = "ExpertiseCard"

export { ExpertiseCard }
