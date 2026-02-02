"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const About = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden bg-black">
      {/* Animated Black/Purple Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-bl from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-25">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-purple-800/20 to-purple-900/30 animate-pulse"></div>
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-purple-800/8 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-310 mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About <span className="text-purple-500">Me</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Passionate frontend developer crafting exceptional digital
              experiences
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div
              className="relative"
              data-aos="flip-right"
              data-aos-delay="200"
            >
              <div className="aspect-square rounded-2xl overflow-hidden border-4 border-purple-600/30">
                <img
                  src="https://picsum.photos/seed/profile/500/500.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-purple-600 rounded-full p-4">
                <div className="text-white text-2xl font-bold">10+</div>
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-6" data-aos="fade-up" data-aos-delay="400">
              <Card className="bg-black/40 backdrop-blur-md border border-purple-900/30 hover:border-purple-600/50 transition-all duration-300 hover:bg-purple-900/10">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    Professional Journey
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    With over a decade of experience in frontend development,
                    I've had the privilege of working with startups and
                    enterprises to build scalable, performant web applications.
                    My journey began with simple websites and evolved into
                    architecting complex systems that serve millions of users.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    I specialize in React ecosystems, modern JavaScript
                    frameworks, and creating seamless user experiences that
                    bridge the gap between design and functionality. My approach
                    combines technical excellence with a deep understanding of
                    user needs and business goals.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-black/40 backdrop-blur-md border border-purple-900/30 hover:border-purple-600/50 transition-all duration-300 hover:bg-purple-900/10">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    Core Philosophy
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    I believe in writing clean, maintainable code that stands
                    the test of time. Every project is an opportunity to push
                    boundaries, learn new technologies, and deliver exceptional
                    value to users and stakeholders.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    Whether it's optimizing performance for better user
                    experience or implementing scalable architectures for
                    business growth, I'm committed to excellence in every aspect
                    of frontend development.
                  </p>
                </CardContent>
              </Card>

              {/* Key Highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                  <div className="text-purple-500 font-semibold mb-2">
                    🎯 Focus Areas
                  </div>
                  <div className="text-gray-300 text-sm">
                    Performance, Accessibility, Scalability
                  </div>
                </div>
                <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                  <div className="text-purple-500 font-semibold mb-2">
                    💡 Passion
                  </div>
                  <div className="text-gray-300 text-sm">
                    Creating intuitive digital experiences
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
