"use client";

import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FilterControls } from "@/components/gallery/FilterControls";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { ImageModal } from "@/components/gallery/ImageModal";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import {
  categories,
  galleryImages,
  type GalleryImage,
} from "@/components/gallery/galleryData";

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState(
    categories[0]?.id || "",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [filteredImages, setFilteredImages] = useState(galleryImages);

  // Dynamic counts for SEO
  const totalImages = galleryImages.length;

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  useEffect(() => {
    let filtered = galleryImages;

    // Filter by category (always filter since no "all" option)
    filtered = filtered.filter((img) => img.category === selectedCategory);

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (img) =>
          img.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          img.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          img.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase()),
          ),
      );
    }

    setFilteredImages(filtered);
  }, [selectedCategory, searchTerm]);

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
        content={`Explore my comprehensive project gallery featuring UI/UX designs, dashboards, mobile interfaces, and web applications. Browse ${totalImages}+ design samples categorized by project type.`}
      />
      <meta
        name="keywords"
        content="UI design, UX design, portfolio, gallery, web design, mobile design, dashboard, ecommerce, edtech"
      />
      <meta property="og:title" content="Project Gallery - Mahmoud Fathy" />
      <meta
        property="og:description"
        content={`Browse my complete project gallery with ${totalImages}+ UI/UX designs, dashboards, and web applications.`}
      />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="/images/mainahmed.png" />

      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
        {/* Hero Section */}
        <GalleryHero />

        {/* Filters and Search */}
        <section className="py-16 border-b border-gray-800/50 backdrop-blur-sm bg-black/20">
          <div className="container mx-auto px-6">
            <FilterControls
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 via-transparent to-transparent"></div>
          <div className="container mx-auto px-6 relative z-10">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-2">
                {categories.find((cat) => cat.id === selectedCategory)?.name ||
                  "Gallery"}
              </h2>
              <p className="text-gray-400">
                Showing {filteredImages.length} image
                {filteredImages.length !== 1 ? "s" : ""}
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
