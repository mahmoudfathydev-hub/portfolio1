import React from "react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { useMemo } from "react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  tags: string[];
  title: string;
  description: string;
  projectName: string;
}

interface GalleryGridProps {
  images: GalleryImage[];
  viewMode: "grid" | "list";
  onImageClick: (image: GalleryImage) => void;
}

export const GalleryGrid = React.memo(function GalleryGrid({
  images,
  viewMode,
  onImageClick,
}: GalleryGridProps) {
  // Memoize the images array to prevent unnecessary re-renders
  const memoizedImages = useMemo(() => images, [images]);
  return (
    <>
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {memoizedImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-2xl border border-gray-800/50 hover:border-purple-600/50 transition-all duration-500 cursor-pointer bg-gray-900/30 backdrop-blur-sm hover:shadow-2xl hover:shadow-purple-600/20 hover:scale-105"
              onClick={() => onImageClick(image)}
            >
              <div className="aspect-video relative overflow-hidden bg-gradient-to-br from-gray-900 to-black">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-sm mb-2 line-clamp-1">
                      {image.title}
                    </h3>
                    <p className="text-gray-300 text-xs line-clamp-2">
                      {image.description}
                    </p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-purple-600/90 backdrop-blur-sm rounded-full p-2">
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-gradient-to-t from-gray-900/50 to-transparent">
                <div className="flex flex-wrap gap-1">
                  <Badge
                    variant="secondary"
                    className="text-xs bg-purple-600/20 text-purple-300 border-purple-600/30"
                  >
                    {image.projectName}
                  </Badge>
                  {image.tags.slice(0, 1).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs bg-purple-600/20 text-purple-300 border-purple-600/30 hover:bg-purple-600/30 transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {memoizedImages.map((image, index) => (
            <div
              key={image.id}
              className="flex gap-8 p-8 rounded-2xl border border-gray-800/50 hover:border-purple-600/50 transition-all duration-500 cursor-pointer bg-gray-900/20 backdrop-blur-sm hover:shadow-2xl hover:shadow-purple-600/20"
              onClick={() => onImageClick(image)}
            >
              <div className="w-64 h-48 flex-shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-gray-900 to-black border border-gray-800/50 relative">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="256px"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold text-xl mb-3">
                  {image.title}
                </h3>
                <p className="text-gray-300 mb-4 text-lg leading-relaxed">
                  {image.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge
                    variant="secondary"
                    className="text-sm bg-purple-600/20 text-purple-300 border-purple-600/30"
                  >
                    {image.projectName}
                  </Badge>
                  {image.tags.slice(0, 2).map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-sm bg-purple-600/20 text-purple-300 border-purple-600/30 hover:bg-purple-600/30 transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
});
