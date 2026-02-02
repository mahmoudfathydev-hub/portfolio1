"use client";

import { Card, CardContent } from "@/components/ui/card";

const Stats = () => {
  const stats = [
    {
      number: "10+",
      label: "Years Experience",
      description: "Building scalable web solutions",
    },
    {
      number: "50+",
      label: "Projects Completed",
      description: "Across various industries",
    },
    {
      number: "12+",
      label: "Technologies",
      description: "React, Next.js, TypeScript, Tailwind, Node, Cloud Infra",
    },
    {
      number: "100%",
      label: "Client Satisfaction",
      description: "Dedicated to excellence",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-black">
      {/* Animated Black/Purple Gradient Background */}
      <div className="absolute inset-0">
        {/* Base gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>

        {/* Animated purple gradient overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-purple-800/20 to-purple-900/20 animate-pulse"></div>
        </div>

        {/* Radial gradient for depth */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-purple-800/5 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-310 mx-auto">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="bg-black/40 backdrop-blur-md border border-purple-900/30 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 hover:bg-purple-900/10"
                data-aos="zoom-in"
                data-aos-delay={index * 150}
              >
                <CardContent className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-bold text-purple-500 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-xl font-semibold text-white mb-2">
                    {stat.label}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {stat.description}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
