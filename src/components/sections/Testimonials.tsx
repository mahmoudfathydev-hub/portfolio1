"use client";

import { Card, CardContent } from "@/components/ui/card";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO at TechCorp",
      company: "TechCorp Industries",
      avatar: "https://picsum.photos/seed/sarah/100/100.jpg",
      content:
        "Working with [Your Name] was an exceptional experience. They transformed our frontend architecture, resulting in a 60% improvement in page load times and significantly better user engagement. Their technical expertise and attention to detail are unmatched.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      company: "Innovation Labs",
      avatar: "https://picsum.photos/seed/michael/100/100.jpg",
      content:
        "I've worked with many developers, but [Your Name] stands out for their ability to translate complex requirements into elegant, scalable solutions. They delivered our project ahead of schedule and exceeded all our expectations.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "CEO at StartupHub",
      company: "StartupHub Ventures",
      avatar: "https://picsum.photos/seed/emily/100/100.jpg",
      content:
        "The technical architecture [Your Name] designed for our platform has been instrumental in our growth. They not only built a robust system but also mentored our team, leaving us with knowledge that continues to benefit our organization.",
      rating: 5,
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-xl ${i < rating ? "text-yellow-500" : "text-gray-600"}`}
      >
        ⭐
      </span>
    ));
  };

  return (
    <section className="py-20 relative overflow-hidden bg-black">
      {/* Animated Black/Purple Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-tl from-purple-900/30 via-purple-800/20 to-purple-900/30 animate-pulse"></div>
        </div>
        <div className="absolute inset-0">
          <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-purple-800/8 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-310 mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Client <span className="text-purple-500">Testimonials</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              What clients say about working with me
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-black/40 backdrop-blur-md border border-purple-900/30 hover:border-purple-600/50 transition-all duration-300 hover:transform hover:scale-105 hover:bg-purple-900/10"
                data-aos="zoom-in-up"
                data-aos-delay={index * 200}
              >
                <CardContent className="p-8">
                  {/* Rating Stars */}
                  <div className="flex mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Testimonial Content */}
                  <blockquote className="text-gray-300 mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Client Info */}
                  <div className="flex items-center space-x-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-purple-600/30"
                    />
                    <div>
                      <div className="font-semibold text-white">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-400">
                        {testimonial.role}
                      </div>
                      <div className="text-sm text-purple-400">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Trust Indicators */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-8 text-gray-400">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🏆</span>
                <span>50+ Happy Clients</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">⭐</span>
                <span>5.0 Average Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🔄</span>
                <span>80% Repeat Business</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
