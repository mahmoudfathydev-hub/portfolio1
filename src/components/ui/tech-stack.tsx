import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "./badge"

interface TechStackProps {
  technologies: string[]
  className?: string
  variant?: "default" | "compact"
}

const TechStack = React.forwardRef<HTMLDivElement, TechStackProps>(
  ({ technologies, className, variant = "default" }, ref) => {
    const getBadgeVariant = (tech: string) => {
      const colors: { [key: string]: string } = {
        'React': 'bg-blue-600/20 text-blue-400 border-blue-600/30',
        'Next.js': 'bg-gray-600/20 text-gray-400 border-gray-600/30',
        'TypeScript': 'bg-blue-600/20 text-blue-400 border-blue-600/30',
        'Tailwind CSS': 'bg-cyan-600/20 text-cyan-400 border-cyan-600/30',
        'Node.js': 'bg-green-600/20 text-green-400 border-green-600/30',
        'GraphQL': 'bg-pink-600/20 text-pink-400 border-pink-600/30',
        'Docker': 'bg-blue-600/20 text-blue-400 border-blue-600/30',
        'MongoDB': 'bg-green-600/20 text-green-400 border-green-600/30',
        'PostgreSQL': 'bg-blue-600/20 text-blue-400 border-blue-600/30',
        'Redis': 'bg-red-600/20 text-red-400 border-red-600/30',
        'AWS': 'bg-orange-600/20 text-orange-400 border-orange-600/30',
        'Vercel': 'bg-gray-600/20 text-gray-400 border-gray-600/30',
        'Prisma': 'bg-blue-600/20 text-blue-400 border-blue-600/30',
        'Socket.io': 'bg-green-600/20 text-green-400 border-green-600/30',
        'Chart.js': 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
        'NextAuth': 'bg-purple-600/20 text-purple-400 border-purple-600/30',
        'Contentful': 'bg-blue-600/20 text-blue-400 border-blue-600/30',
        'Algolia': 'bg-purple-600/20 text-purple-400 border-purple-600/30',
        'D3.js': 'bg-orange-600/20 text-orange-400 border-orange-600/30',
        'WebSocket': 'bg-green-600/20 text-green-400 border-green-600/30',
        'Express': 'bg-gray-600/20 text-gray-400 border-gray-600/30',
        'CSS': 'bg-pink-600/20 text-pink-400 border-pink-600/30',
        'Accessibility': 'bg-purple-600/20 text-purple-400 border-purple-600/30',
        'State Management': 'bg-green-600/20 text-green-400 border-green-600/30'
      }
      return colors[tech] || 'bg-purple-600/20 text-purple-400 border-purple-600/30'
    }

    const badgeSize = variant === "compact" ? "text-xs px-2 py-1" : "text-xs px-3 py-1"

    return (
      <div 
        ref={ref}
        className={cn(
          "flex flex-wrap gap-2",
          className
        )}
      >
        {technologies.map((tech, index) => (
          <Badge
            key={index}
            variant="secondary"
            className={cn(
              getBadgeVariant(tech),
              badgeSize
            )}
          >
            {tech}
          </Badge>
        ))}
      </div>
    )
  }
)
TechStack.displayName = "TechStack"

export { TechStack }
