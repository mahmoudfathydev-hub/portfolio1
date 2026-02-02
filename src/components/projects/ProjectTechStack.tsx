"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code } from "lucide-react";

interface ProjectTechStackProps {
  techStack: string[];
}

export function ProjectTechStack({ techStack }: ProjectTechStackProps) {
  return (
    <Card className="bg-black/40 backdrop-blur-md border border-purple-900/30" data-aos="fade-left">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Code className="w-5 h-5 text-purple-500 mr-2" />
          Tech Stack
        </h3>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech, index) => (
            <Badge 
              key={index}
              variant="secondary" 
              className="bg-purple-600/20 text-purple-400 border-purple-600/30"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
