"use client";

import { NewButton } from "@/components/ui/new-button";
import { Badge } from "@/components/ui/badge";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Black/Purple Gradient Background */}
      <div className="absolute inset-0">
        {/* Base gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>

        {/* Animated purple gradient overlay */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-purple-800/30 to-purple-900/20 animate-pulse"></div>
        </div>

        {/* Radial gradient for depth */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-800/10 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Subtle animated gradient flow */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 via-transparent to-black/50 animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="text-center max-w-310 mx-auto" data-aos="fade-up">
          {/* Available Badge */}
          <Badge
            className="mb-6 bg-purple-600/20 text-purple-400 border-purple-600/50 px-4 py-2"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            AVAILABLE FOR HIGH-SCALE PROJECTS
          </Badge>

          {/* Main Title */}
          <h1
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-8 leading-tight"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            Building Digital
            <span className="block text-purple-500">Architectures</span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-2xl md:text-3xl text-gray-300 mb-12 max-w-3xl mx-auto font-light"
            data-aos="fade-right"
            data-aos-delay="600"
          >
            Senior Frontend Architect specializing in React & Next.js
          </p>

          {/* Description */}
          <p
            className="text-xl text-gray-400 mb-16 max-w-4xl mx-auto font-light leading-relaxed"
            data-aos="flip-up"
            data-aos-delay="800"
          >
            Crafting exceptional digital experiences with cutting-edge
            technologies, scalable architectures, and pixel-perfect
            implementations.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center max-w-310 mx-auto"
            data-aos="fade-up"
            data-aos-delay="800"
          >
            <NewButton size="lg" className="px-8 py-4 text-lg">
              View My Work
            </NewButton>
            <NewButton
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg"
            >
              Contact Me
            </NewButton>
          </div>

          {/* Scroll Indicator */}
          <div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 max-w-310 mx-auto text-center"
            data-aos="fade-up"
            data-aos-delay="1000"
          >
            <div className="animate-bounce">
              <div className="w-6 h-10 border-2 border-purple-500 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-purple-500 rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
