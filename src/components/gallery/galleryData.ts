import projectsData from "@/data/projects.json";

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  tags: string[];
  title: string;
  description: string;
  projectName: string;
}

// Generate gallery images from projects.json data
export const generateGalleryImages = (): GalleryImage[] => {
  const images: GalleryImage[] = [];

  projectsData.projects.forEach((project) => {
    project.images.slice(0, 4).forEach((image, index) => {
      images.push({
        id: image.id,
        src: image.img,
        alt: `${project.name} - Image ${index + 1}`,
        tags: generateTags(project, index),
        title: generateImageTitle(project, index),
        description: generateImageDescription(project, index),
        projectName: project.name,
      });
    });
  });

  return images;
};

// Helper functions to generate metadata
function generateTags(project: any, imageIndex: number): string[] {
  const baseTags = [project.name.toLowerCase().replace(/\s+/g, "-")];

  if (imageIndex === 0) baseTags.push("main", "hero");
  if (imageIndex === 1) baseTags.push("homepage", "landing");
  if (imageIndex === 2) baseTags.push("secondary", "feature");
  if (imageIndex === 3) baseTags.push("detail", "interface");

  // Add project-specific tags
  if (project.tools_and_libraries) {
    const tools = project.tools_and_libraries.slice(0, 2);
    baseTags.push(
      ...tools.map((tool: string) => tool.toLowerCase().replace(/\s+/g, "-")),
    );
  }

  return baseTags;
}

function generateImageTitle(project: any, imageIndex: number): string {
  const titles = [
    `${project.name} - Main Interface`,
    `${project.name} - Homepage`,
    `${project.name} - Feature Showcase`,
    `${project.name} - Interface Detail`,
  ];

  return titles[imageIndex] || `${project.name} - Interface ${imageIndex + 1}`;
}

function generateImageDescription(project: any, imageIndex: number): string {
  const descriptions = [
    `Main interface of ${project.name} showcasing core functionality and design`,
    `Homepage and landing page design for ${project.name}`,
    `Key feature showcase from ${project.name} project`,
    `Interface detail and component from ${project.name}`,
  ];

  return (
    descriptions[imageIndex] || `Interface design from ${project.name} project`
  );
}

// Export generated data
export const galleryImages = generateGalleryImages();
