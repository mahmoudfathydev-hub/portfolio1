"use client";

import { useState, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import {
  galleryImages,
  type GalleryImage,
} from "@/components/gallery/galleryData";
import { SearchBar } from "@/components/gallery/SearchBar";

// Dynamically import gallery components
const GalleryHero = dynamic(
  () =>
    import("@/components/gallery/GalleryHero").then((mod) => ({
      default: mod.GalleryHero,
    })),
  {
    loading: () => (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Loading gallery...</div>
      </div>
    ),
  },
);

const GalleryGrid = dynamic(
  () =>
    import("@/components/gallery/GalleryGrid").then((mod) => ({
      default: mod.GalleryGrid,
    })),
  {
    loading: () => (
      <div className="py-16 flex items-center justify-center">
        <div className="text-white text-xl">Loading images...</div>
      </div>
    ),
  },
);

const ImageModal = dynamic(
  () =>
    import("@/components/gallery/ImageModal").then((mod) => ({
      default: mod.ImageModal,
    })),
  {
    ssr: false, // Modal should only render on client
  },
);

export default function Gallery() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Memoize filtered images to prevent unnecessary recalculations
  const filteredImages = useMemo(() => {
    if (!searchTerm) return galleryImages;

    return galleryImages.filter(
      (image) =>
        image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        image.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        image.tags.some((tag) =>
          tag.toLowerCase().includes(searchTerm.toLowerCase()),
        ),
    );
  }, [searchTerm]);

  // Debounced search to improve performance
  const debouncedSearch = useCallback((term: string) => {
    const timer = setTimeout(() => {
      setSearchTerm(term);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const handleSearchChange = (term: string) => {
    debouncedSearch(term);
  };

  const handleImageDownload = (image: GalleryImage) => {
    const link = document.createElement("a");
    link.href = image.src;
    link.download = `${image.title.replace(/\s+/g, "_")}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* SEO Meta Tags */}
      <title>Project Gallery - Mahmoud Fathy | UI/UX Design Showcase</title>
      <meta
        name="description"
        content={`Explore my comprehensive project gallery featuring UI/UX designs, dashboards, mobile interfaces, and web applications. Browse ${galleryImages.length}+ design samples from my portfolio.`}
      />
      <meta
        name="keywords"
        content="UI design, UX design, portfolio, gallery, web design, mobile design, dashboard, ecommerce, edtech"
      />
      <meta property="og:title" content="Project Gallery - Mahmoud Fathy" />
      <meta
        property="og:description"
        content={`Browse my complete project gallery with ${galleryImages.length}+ UI/UX designs, dashboards, and web applications.`}
      />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="/images/mainahmed.png" />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
        {/* Hero Section */}
        <GalleryHero />

        {/* Search and View Mode Controls */}
        <section className="py-8 border-b border-gray-800/50 backdrop-blur-sm bg-black/20">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-center">
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={handleSearchChange}
              />

              <div className="flex items-center gap-2 bg-gray-900/50 backdrop-blur-sm rounded-lg p-1 border border-gray-800/50">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-4 py-2 rounded-md transition-all duration-300 ${
                    viewMode === "grid"
                      ? "bg-purple-600 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Grid View
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-4 py-2 rounded-md transition-all duration-300 ${
                    viewMode === "list"
                      ? "bg-purple-600 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  List View
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 via-transparent to-transparent"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">
                Project Gallery
              </h2>
              <p className="text-gray-400">
                Showing {filteredImages.length} of {galleryImages.length} image
                {galleryImages.length !== 1 ? "s" : ""}
                {searchTerm && ` (filtered by "${searchTerm}")`}
              </p>
            </div>

            <GalleryGrid
              images={filteredImages}
              viewMode={viewMode}
              onImageClick={setSelectedImage}
            />
          </div>
        </section>

        {/* Image Modal */}
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onDownload={handleImageDownload}
        />
      </div>
    </>
  );
}
