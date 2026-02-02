"use client";

import { NewButton } from "@/components/ui/new-button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar, Clock, Users, Target } from "lucide-react";

interface ProjectHeroProps {
  project: {
    id: number;
    name: string;
    slug: string;
    desc: string;
    features: string[];
    tools_and_libraries: string[];
    architecture: string[];
    design_system: string[];
    status: string[];
    goal: string;
    images: { id: number; img: string }[];
    netlify?: string;
    vercel?: string;
    github: string;
  };
  onBack: () => void;
}

export function ProjectHero({ project, onBack }: ProjectHeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-purple-900/40 animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <NewButton variant="ghost" onClick={onBack} className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </NewButton>

          {/* Project Header */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <Badge className="mb-4 bg-purple-600/20 text-purple-400 border-purple-600/50">
                {project.tools_and_libraries?.[0] || "Frontend Project"}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {project.name}
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                {project.desc}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <NewButton className="flex-1" asChild>
                  <a
                    href={project.netlify || project.vercel || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    View Live Project
                  </a>
                </NewButton>
                <NewButton variant="outline" className="flex-1" asChild>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    View Source Code
                  </a>
                </NewButton>
              </div>
            </div>

            {/* Project Image */}
            <div data-aos="fade-left">
              <div className="relative rounded-2xl overflow-hidden border-4 border-purple-600/30">
                <img
                  src={project.images[0]?.img || "/images/placeholder.png"}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
