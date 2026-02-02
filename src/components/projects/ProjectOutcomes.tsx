"use client";

import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

interface ProjectOutcomesProps {
  outcomes: string[];
}

export function ProjectOutcomes({ outcomes }: ProjectOutcomesProps) {
  return (
    <Card className="bg-black/40 backdrop-blur-md border border-purple-900/30" data-aos="fade-left" data-aos-delay="100">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
          Key Outcomes
        </h3>
        <div className="space-y-3">
          {outcomes.map((outcome, index) => (
            <div key={index} className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-300 text-sm">{outcome}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
