import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "./card"
import { Avatar } from "./avatar"

interface TestimonialCardProps {
  name: string
  role: string
  company: string
  avatar: string
  content: string
  rating: number
  className?: string
  aosDelay?: number
}

const TestimonialCard = React.forwardRef<HTMLDivElement, TestimonialCardProps>(
  ({ name, role, company, avatar, content, rating, className, aosDelay = 0 }, ref) => {
    const renderStars = (rating: number) => {
      return Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`text-xl ${i < rating ? 'text-yellow-500' : 'text-gray-600'}`}>
          ⭐
        </span>
      ))
    }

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
        <CardContent className="p-8">
          {/* Rating Stars */}
          <div className="flex mb-4">
            {renderStars(rating)}
          </div>

          {/* Testimonial Content */}
          <blockquote className="text-gray-300 mb-6 leading-relaxed">
            "{content}"
          </blockquote>

          {/* Client Info */}
          <div className="flex items-center space-x-4">
            <Avatar src={avatar} alt={name} size="md" />
            <div>
              <div className="font-semibold text-white">
                {name}
              </div>
              <div className="text-sm text-gray-400">
                {role}
              </div>
              <div className="text-sm text-purple-400">
                {company}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }
)
TestimonialCard.displayName = "TestimonialCard"

export { TestimonialCard }
