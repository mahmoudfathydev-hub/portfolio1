"use client";

import { Button } from "@/components/ui/button";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Home,
  Briefcase,
  FileText,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "mahmoudfathy.dev@gmail.com",
      href: "mailto:mahmoudfathy.dev@gmail.com",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+20 120 048 1281",
      href: "tel:+201200481281",
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: "WhatsApp",
      value: "+20 120 048 1281",
      href: "https://wa.me/201200481281",
    },
  ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      href: "https://linkedin.com/in/mahmoud-fathy",
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      href: "https://github.com/mahmoudfathydev-hub",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      href: "mailto:mahmoudfathy.dev@gmail.com",
    },
  ];

  const quickLinks = [
    { icon: <Home className="w-4 h-4" />, label: "Home", href: "#home" },
    {
      icon: <Briefcase className="w-4 h-4" />,
      label: "Portfolio",
      href: "#projects",
    },
    {
      icon: <FileText className="w-4 h-4" />,
      label: "Services",
      href: "#services",
    },
    { icon: <Mail className="w-4 h-4" />, label: "Contact", href: "#contact" },
  ];

  return (
    <footer
      id="contact"
      className="bg-black border-t border-purple-900/30 relative overflow-hidden"
    >
      {/* Animated Black/Purple Gradient Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-15">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-purple-900/40 animate-pulse"></div>
        </div>
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-1/2 w-[600px] h-[300px] bg-purple-800/8 rounded-full blur-3xl animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Me */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold text-white mb-4">
                About Me
              </h3>
              <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                I'm a frontend developer passionate about crafting clean,
                modern, and interactive web experiences that users love.
              </p>

              {/* Location */}
              <div className="flex items-center space-x-2 text-gray-400 text-sm mb-6">
                <MapPin className="w-4 h-4 text-purple-500" />
                <span>Kafr El-Dawar, El Beharia, Egypt</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">
                Quick Links
              </h3>
              <div className="space-y-3">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition-all duration-200 hover:translate-x-1 group"
                  >
                    <div className="text-purple-500 group-hover:scale-110 transition-transform">
                      {link.icon}
                    </div>
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">Contact</h3>
              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <a
                    key={index}
                    href={contact.href}
                    className="flex items-center space-x-3 text-gray-300 hover:text-purple-400 transition-colors duration-200 group"
                  >
                    <div className="text-purple-500 group-hover:scale-110 transition-transform">
                      {contact.icon}
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">
                        {contact.label}
                      </div>
                      <div className="text-sm">{contact.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Follow Us */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-6">
                Follow Us
              </h3>
              <div className="space-y-4">
                <p className="text-gray-300 text-sm mb-6">
                  Connect with me on social media for updates and
                  collaborations.
                </p>
                <div className="flex space-x-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-300 hover:bg-purple-600 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-600/25"
                      title={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
              <div>© {currentYear} Mahmoud Fathy. All rights reserved.</div>
              <div className="mt-4 md:mt-0">
                Available for freelance projects • Remote-friendly
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
