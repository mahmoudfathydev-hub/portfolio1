import * as React from "react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { NewButton } from "./new-button";
import { TechStack } from "./tech-stack";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  className?: string;
  aosDelay?: number;
}

const ProjectCard = React.forwardRef<HTMLDivElement, ProjectCardProps>(
  (
    {
      title,
      description,
      techStack,
      image,
      liveUrl = "#",
      githubUrl = "#",
      className,
      aosDelay = 0,
    },
    ref,
  ) => {
    return (
      <Card
        ref={ref}
        className={cn(
          "bg-gray-900/50 border-gray-700 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden group",
          className,
        )}
        data-aos="fade-up"
        data-aos-delay={aosDelay}
      >
        {/* Project Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>

        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-semibold text-white">
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <p className="text-gray-300 text-sm leading-relaxed">{description}</p>

          {/* Tech Stack */}
          <TechStack technologies={techStack} variant="compact" />

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <NewButton size="sm" className="flex-1" asChild>
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Project
              </a>
            </NewButton>
            <NewButton size="sm" variant="outline" asChild>
              <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
              </a>
            </NewButton>
          </div>
        </CardContent>
      </Card>
    );
  },
);
ProjectCard.displayName = "ProjectCard";

export { ProjectCard };
