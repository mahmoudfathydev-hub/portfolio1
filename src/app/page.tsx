"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

// Dynamically import heavy sections
const Hero = dynamic(() => import("@/components/sections/Hero"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-white text-xl">Loading...</div>
    </div>
  ),
});

const Stats = dynamic(() => import("@/components/sections/Stats"), {
  loading: () => (
    <div className="py-20 bg-black flex items-center justify-center">
      <div className="text-white text-xl">Loading stats...</div>
    </div>
  ),
});

const Expertise = dynamic(() => import("@/components/sections/Expertise"), {
  loading: () => (
    <div className="py-20 bg-black flex items-center justify-center">
      <div className="text-white text-xl">Loading expertise...</div>
    </div>
  ),
});

const Projects = dynamic(() => import("@/components/sections/Projects"), {
  loading: () => (
    <div className="py-20 bg-black flex items-center justify-center">
      <div className="text-white text-xl">Loading projects...</div>
    </div>
  ),
});

const About = dynamic(() => import("@/components/sections/About"), {
  loading: () => (
    <div className="py-20 bg-black flex items-center justify-center">
      <div className="text-white text-xl">Loading about...</div>
    </div>
  ),
});

const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials"),
  {
    loading: () => (
      <div className="py-20 bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading testimonials...</div>
      </div>
    ),
  },
);

const Blog = dynamic(() => import("@/components/sections/Blog"), {
  loading: () => (
    <div className="py-20 bg-black flex items-center justify-center">
      <div className="text-white text-xl">Loading blog...</div>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Stats />
      <Expertise />
      <Projects />
      <About />
      <Testimonials />
      <Blog />
    </div>
  );
}
