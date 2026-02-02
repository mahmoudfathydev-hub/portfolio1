"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Rocket, CheckCircle } from "lucide-react";

interface ProjectFeaturesProps {
  features: string[];
}

export function ProjectFeatures({ features }: ProjectFeaturesProps) {
  return (
    <Card className="bg-black/40 backdrop-blur-md border border-purple-900/30" data-aos="fade-up" data-aos-delay="100">
      <CardContent className="p-8">
        <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
          <Rocket className="w-6 h-6 text-purple-500 mr-3" />
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
