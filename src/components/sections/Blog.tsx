"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NewButton } from "@/components/ui/new-button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      title: "Building Scalable React Applications",
      excerpt:
        "Learn the best practices for creating maintainable and scalable React applications that can grow with your business needs.",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "React",
      image: "https://picsum.photos/seed/blog1/400/200.jpg",
      slug: "#",
    },
    {
      title: "Next.js Performance Optimization Guide",
      excerpt:
        "Discover advanced techniques for optimizing Next.js applications for better performance, SEO, and user experience.",
      date: "2024-01-10",
      readTime: "12 min read",
      category: "Next.js",
      image: "https://picsum.photos/seed/blog2/400/200.jpg",
      slug: "#",
    },
    {
      title: "Modern CSS Architecture with Tailwind",
      excerpt:
        "Explore how to build maintainable CSS architectures using Tailwind CSS and modern design system principles.",
      date: "2024-01-05",
      readTime: "6 min read",
      category: "CSS",
      image: "https://picsum.photos/seed/blog3/400/200.jpg",
      slug: "#",
    },
    {
      title: "TypeScript Best Practices for Frontend",
      excerpt:
        "A comprehensive guide to writing type-safe frontend code with TypeScript, including advanced patterns and techniques.",
      date: "2023-12-28",
      readTime: "10 min read",
      category: "TypeScript",
      image: "https://picsum.photos/seed/blog4/400/200.jpg",
      slug: "#",
    },
    {
      title: "State Management in Modern React Apps",
      excerpt:
        "Compare different state management solutions and learn when to use each approach in your React applications.",
      date: "2023-12-20",
      readTime: "15 min read",
      category: "State Management",
      image: "https://picsum.photos/seed/blog5/400/200.jpg",
      slug: "#",
    },
    {
      title: "Accessibility in Web Development",
      excerpt:
        "Learn how to build accessible web applications that work for everyone, including best practices and common pitfalls.",
      date: "2023-12-15",
      readTime: "7 min read",
      category: "Accessibility",
      image: "https://picsum.photos/seed/blog6/400/200.jpg",
      slug: "#",
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      React: "bg-blue-600/20 text-blue-400 border-blue-600/30",
      "Next.js": "bg-gray-600/20 text-gray-400 border-gray-600/30",
      CSS: "bg-pink-600/20 text-pink-400 border-pink-600/30",
      TypeScript: "bg-blue-600/20 text-blue-400 border-blue-600/30",
      "State Management": "bg-green-600/20 text-green-400 border-green-600/30",
      Accessibility: "bg-purple-600/20 text-purple-400 border-purple-600/30",
    };
    return (
      colors[category] ||
      "bg-purple-600/20 text-purple-400 border-purple-600/30"
    );
  };

  return (
    <section id="blog" className="py-20 relative overflow-hidden bg-black">
      {/* Animated Black/Purple Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-l from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-25">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/35 via-purple-800/25 to-purple-900/35 animate-pulse"></div>
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/3 w-[550px] h-[550px] bg-purple-800/8 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-310 mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Latest <span className="text-purple-500">Blog</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Insights, tutorials, and thoughts on web development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card
                key={index}
                className="bg-black/40 backdrop-blur-md border border-purple-900/30 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden group hover:bg-purple-900/10"
                data-aos="flip-up"
                data-aos-delay={index * 100}
              >
                {/* Blog Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className={getCategoryColor(post.category)}>
                      {post.category}
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-semibold text-white line-clamp-2">
                    {post.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Meta Information */}
                  <div className="flex items-center space-x-4 text-gray-400 text-sm">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Excerpt */}
                  <p className="text-gray-300 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Read More Button */}
                  <NewButton
                    variant="ghost"
                    className="p-0 h-auto border-0 hover:bg-transparent"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </NewButton>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* View All Posts Button */}
          <div className="text-center mt-12">
            <NewButton variant="outline" size="lg" className="px-8 py-4">
              View All Posts
            </NewButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
