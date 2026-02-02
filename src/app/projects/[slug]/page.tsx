"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { NewButton } from "@/components/ui/new-button";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectOverview } from "@/components/projects/ProjectOverview";
import { ProjectFeatures } from "@/components/projects/ProjectFeatures";
import { ProjectChallenges } from "@/components/projects/ProjectChallenges";
import { ProjectTechStack } from "@/components/projects/ProjectTechStack";
import { ProjectOutcomes } from "@/components/projects/ProjectOutcomes";
import projectsData from "@/data/projects.json";

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize AOS only if it hasn't been initialized
    if (typeof window !== "undefined" && !(window as any).AOS) {
      AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
      });
    }

    const slug = params.slug as string;
    const projectInfo = projectsData.projects.find((p) => p.slug === slug);

    if (projectInfo) {
      setProject(projectInfo);
    }
    setLoading(false);
  }, [params.slug]);

  const handleBack = () => {
    router.push("/#projects");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading project details...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-white text-2xl mb-4">Project Not Found</h1>
          <NewButton onClick={handleBack}>Back to Projects</NewButton>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <ProjectHero project={project} onBack={handleBack} />

      {/* Detailed Content */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <ProjectOverview longDescription={project.desc} />
                <ProjectFeatures features={project.features} />
                <ProjectChallenges challenges={project.status} />
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                <ProjectTechStack techStack={project.tools_and_libraries} />
                <ProjectOutcomes outcomes={[project.goal]} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
