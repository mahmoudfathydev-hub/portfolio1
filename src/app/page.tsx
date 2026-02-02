"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Components
import {
  Hero,
  Stats,
  Expertise,
  Projects,
  About,
  Testimonials,
  Blog,
} from "@/components/sections";

export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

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
