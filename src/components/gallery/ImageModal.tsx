import { NewButton } from "@/components/ui/new-button";
import { Download, Eye } from "lucide-react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  tags: string[];
  title: string;
  description: string;
  projectName: string;
}

interface ImageModalProps {
  image: GalleryImage | null;
  onClose: () => void;
  onDownload?: (image: GalleryImage) => void;
}

export function ImageModal({ image, onClose, onDownload }: ImageModalProps) {
  if (!image) return null;

  const handleDownload = () => {
    if (onDownload) {
      onDownload(image);
    } else {
      const link = document.createElement("a");
      link.href = image.src;
      link.download = `${image.title.replace(/\s+/g, "_")}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-6xl w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-gray-900 rounded-full hover:bg-gray-800 transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="bg-gray-900 rounded-lg overflow-hidden">
          <div className="relative">
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-auto max-h-[60vh] object-contain"
            />
          </div>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              {image.title}
            </h2>
            <p className="text-gray-300 mb-4">{image.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {image.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-purple-600/20 text-purple-400 border border-purple-600/30 rounded text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <NewButton onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download
              </NewButton>
              <NewButton variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                View Full Size
              </NewButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
