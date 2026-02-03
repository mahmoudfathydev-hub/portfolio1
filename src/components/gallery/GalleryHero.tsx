import { galleryImages } from "./galleryData";

export function GalleryHero() {
  const totalImages = galleryImages.length;
  const totalProjects = new Set(galleryImages.map((img) => img.projectName))
    .size;

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/40 via-purple-800/30 to-purple-900/40 animate-pulse"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Project <span className="text-purple-500">Gallery</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Explore my complete collection of UI/UX designs, dashboards, and web
            applications. Browse through {totalImages}+ design samples organized
            by project.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div
              className="text-center"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="text-3xl font-bold text-purple-500">
                {totalImages}+
              </div>
              <div className="text-gray-400">Total Images</div>
            </div>
            <div
              className="text-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="text-3xl font-bold text-purple-500">
                {totalProjects}
              </div>
              <div className="text-gray-400">Projects</div>
            </div>
            <div
              className="text-center"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="text-3xl font-bold text-purple-500">100%</div>
              <div className="text-gray-400">Original Work</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
