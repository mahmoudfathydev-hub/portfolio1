import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { Badge } from "./badge";
import { Button } from "./button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import Image from "next/image";

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  slug: string;
  className?: string;
}

const BlogCard = React.forwardRef<HTMLDivElement, BlogCardProps>(
  (
    { title, excerpt, date, readTime, category, image, slug, className },
    ref,
  ) => {
    const getCategoryColor = (category: string) => {
      const colors: { [key: string]: string } = {
        React: "bg-blue-600/20 text-blue-400 border-blue-600/30",
        "Next.js": "bg-gray-600/20 text-gray-400 border-gray-600/30",
        CSS: "bg-pink-600/20 text-pink-400 border-pink-600/30",
        TypeScript: "bg-blue-600/20 text-blue-400 border-blue-600/30",
        "State Management":
          "bg-green-600/20 text-green-400 border-green-600/30",
        Accessibility: "bg-purple-600/20 text-purple-400 border-purple-600/30",
      };
      return (
        colors[category] ||
        "bg-purple-600/20 text-purple-400 border-purple-600/30"
      );
    };

    return (
      <Card
        ref={ref}
        className={cn(
          "bg-gray-800/50 border-gray-700 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden group animate-fade-in",
          className,
        )}
      >
        {/* Blog Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <Badge className={getCategoryColor(category)}>{category}</Badge>
          </div>
        </div>

        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-semibold text-white line-clamp-2">
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Meta Information */}
          <div className="flex items-center space-x-4 text-gray-400 text-sm">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date(date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{readTime}</span>
            </div>
          </div>

          {/* Excerpt */}
          <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
            {excerpt}
          </p>

          {/* Read More Button */}
          <Button
            variant="ghost"
            className="text-purple-400 hover:text-purple-300 hover:bg-purple-600/10 p-0 h-auto"
            asChild
          >
            <a href={slug}>
              Read More
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </CardContent>
      </Card>
    );
  },
);
BlogCard.displayName = "BlogCard";

export { BlogCard };
