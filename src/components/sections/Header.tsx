"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { NewButton } from "@/components/ui/new-button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Projects", href: "#projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/90 backdrop-blur-md border-b border-purple-900/30"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-310 mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="text-2xl font-bold text-white">
              <span className="text-purple-500">PHARAON</span>.DEV
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-gray-300 hover:text-purple-400 transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
              <NewButton className="px-6 py-2">HIRE ME</NewButton>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation - Above Hero */}
      {isMobileMenuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 md:hidden bg-black/95 backdrop-blur-md border-b border-purple-900/30">
          <div className="container mx-auto px-6 py-6">
            <div className="grid grid-cols-2 gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-center p-4 text-gray-300 hover:text-purple-400 hover:bg-purple-600/10 rounded-lg transition-all duration-200 text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <NewButton className="w-full max-w-xs">HIRE ME</NewButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
