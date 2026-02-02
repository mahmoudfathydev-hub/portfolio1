"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Target } from "lucide-react";

interface ProjectChallengesProps {
  challenges: string[];
}

export function ProjectChallenges({ challenges }: ProjectChallengesProps) {
  return (
    <Card className="bg-black/40 backdrop-blur-md border border-purple-900/30" data-aos="fade-up" data-aos-delay="200">
      <CardContent className="p-8">
        <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
          <Target className="w-6 h-6 text-purple-500 mr-3" />
          Challenges & Solutions
        </h2>
        <div className="space-y-4">
          {challenges.map((challenge, index) => (
            <div key={index} className="border-l-4 border-purple-600 pl-4">
              <p className="text-gray-300">{challenge}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
