"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NewButton } from "@/components/ui/new-button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Calendar } from "lucide-react";
import Image from "next/image";
import projectsData from "@/data/projects.json";
import { memo } from "react";

const Projects = memo(() => {
  const projects = projectsData.projects;

  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-black">
      {/* Animated Black/Purple Gradient Background */}
      <div className="absolute inset-0">
        {/* Base gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-gray-900 to-black"></div>

        {/* Animated purple gradient overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-purple-800/20 to-purple-900/40 animate-pulse"></div>
        </div>

        {/* Radial gradient for depth */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-purple-800/6 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] bg-purple-900/6 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "4s" }}
          ></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-310 mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Project <span className="text-purple-500">Timeline</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A chronological journey through my recent work, showcasing
              evolution in technologies and problem-solving approaches.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-purple-600/30 hidden md:block"></div>

            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-purple-600 rounded-full border-4 border-purple-900 hidden md:block z-10">
                  <div className="w-2 h-2 bg-white rounded-full mx-auto mt-1"></div>
                </div>

                {/* Project Card */}
                <div
                  className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}
                >
                  <Card
                    className="bg-black/40 backdrop-blur-md border border-purple-900/30 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden group hover:bg-purple-900/10 cursor-pointer"
                    onClick={() =>
                      (window.location.href = `/projects/${project.slug}`)
                    }
                  >
                    {/* Date Badge */}
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-purple-600/20 text-purple-400 border-purple-600/50">
                        <Calendar className="w-3 h-3 mr-1" />
                        {project.status[0]}
                      </Badge>
                    </div>

                    {/* Project Image */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={
                          project.images[0]?.img || "/images/placeholder.png"
                        }
                        alt={project.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                        placeholder="blur"
                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    <CardHeader className="pb-4">
                      <Badge className="w-fit mb-2 bg-indigo-600/20 text-indigo-400 border-indigo-600/30">
                        {project.tools_and_libraries[0]}
                      </Badge>
                      <CardTitle className="text-xl font-semibold text-white">
                        {project.name}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {project.desc}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2">
                        {project.tools_and_libraries
                          .slice(0, 4)
                          .map((tech, techIndex) => (
                            <Badge
                              key={techIndex}
                              variant="secondary"
                              className="bg-purple-600/20 text-purple-400 border-purple-600/30 text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3 pt-4">
                        <NewButton size="sm" className="flex-1">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Project
                        </NewButton>
                        <NewButton size="sm" variant="outline">
                          <Github className="w-4 h-4" />
                        </NewButton>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-16">
            <NewButton variant="outline" size="lg" className="px-8 py-4">
              Load Archive
            </NewButton>
          </div>
        </div>
      </div>
    </section>
  );
});

Projects.displayName = "Projects";

export default Projects;
