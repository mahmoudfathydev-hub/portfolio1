"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

interface ProjectOverviewProps {
  longDescription: string;
}

export function ProjectOverview({ longDescription }: ProjectOverviewProps) {
  return (
    <Card className="bg-black/40 backdrop-blur-md border border-purple-900/30" data-aos="fade-up">
      <CardContent className="p-8">
        <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
          <Lightbulb className="w-6 h-6 text-purple-500 mr-3" />
          Project Overview
        </h2>
        <p className="text-gray-300 leading-relaxed">
          {longDescription}
        </p>
      </CardContent>
    </Card>
  );
}
