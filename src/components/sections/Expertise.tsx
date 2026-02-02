"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Expertise = () => {
  const expertiseAreas = [
    {
      title: "Frontend Development",
      description:
        "Building responsive, performant user interfaces with React, Next.js, and modern CSS frameworks",
      icon: "🚀",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "UI/UX Design",
      description:
        "Creating intuitive, accessible, and visually appealing user experiences with design systems",
      icon: "🎨",
      skills: ["Figma", "Design Systems", "Accessibility", "User Research"],
    },
    {
      title: "Performance Optimization",
      description:
        "Optimizing web applications for speed, SEO, and core web vitals",
      icon: "⚡",
      skills: ["Code Splitting", "Lazy Loading", "Caching", "SEO"],
    },
    {
      title: "Modern Web Technologies",
      description:
        "Leveraging cutting-edge tools and frameworks for scalable solutions",
      icon: "🔧",
      skills: ["Node.js", "GraphQL", "Docker", "Cloud Services"],
    },
  ];

  return (
    <section id="expertise" className="py-20 relative overflow-hidden bg-black">
      {/* Animated Black/Purple Gradient Background */}
      <div className="absolute inset-0">
        {/* Base gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>

        {/* Animated purple gradient overlay */}
        <div className="absolute inset-0 opacity-25">
          <div className="absolute inset-0 bg-gradient-to-l from-purple-900/30 via-purple-800/20 to-purple-900/30 animate-pulse"></div>
        </div>

        {/* Radial gradient for depth */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple-800/8 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-purple-900/8 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "3s" }}
          ></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-310 mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Technical <span className="text-purple-500">Expertise</span>
            </h2>
            <p className="text-xl text-gray-300">
              Specialized in modern web technologies and best practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertiseAreas.map((area, index) => (
              <Card
                key={index}
                className="bg-black/40 backdrop-blur-md border border-purple-900/30 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 group hover:bg-purple-900/10"
                data-aos="flip-left"
                data-aos-delay={index * 200}
              >
                <CardHeader className="text-center pb-4">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {area.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-white">
                    {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                    {area.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {area.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-xs border border-purple-600/30"
                      >
                        {skill}
                      </span>
                    ))}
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

export default Expertise;
