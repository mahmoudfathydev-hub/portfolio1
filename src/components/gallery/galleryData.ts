import projectsData from "@/data/projects.json";

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  tags: string[];
  title: string;
  description: string;
}

// Generate gallery images from projects.json data
export const generateGalleryImages = (): GalleryImage[] => {
  const images: GalleryImage[] = [];

  projectsData.projects.forEach((project) => {
    project.images.forEach((image, index) => {
      images.push({
        id: image.id,
        src: image.img,
        alt: `${project.name} - Image ${index + 1}`,
        category: project.slug,
        tags: generateTags(project, index),
        title: generateImageTitle(project, index),
        description: generateImageDescription(project, index),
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
    `${project.name} - Dashboard View`,
    `${project.name} - User Interface`,
    `${project.name} - Design Detail`,
    `${project.name} - Component View`,
    `${project.name} - Layout Design`,
    `${project.name} - Interactive Element`,
    `${project.name} - User Experience`,
  ];

  return titles[imageIndex] || `${project.name} - Interface ${imageIndex + 1}`;
}

function generateImageDescription(project: any, imageIndex: number): string {
  const descriptions = [
    `Main interface of ${project.name} showcasing core functionality and design`,
    `Homepage and landing page design for ${project.name}`,
    `Key feature showcase from ${project.name} project`,
    `Dashboard or main view from ${project.name}`,
    `User interface component from ${project.name}`,
    `Design detail and layout from ${project.name}`,
    `Interactive component from ${project.name}`,
    `Layout and structure from ${project.name}`,
    `User experience element from ${project.name}`,
    `Interface design from ${project.name}`,
  ];

  return (
    descriptions[imageIndex] || `Interface design from ${project.name} project`
  );
}

// Generate categories based on projects (excluding "all")
export const generateCategories = () => {
  const categories: Array<{ id: string; name: string; count: number }> = [];

  projectsData.projects.forEach((project) => {
    categories.push({
      id: project.slug,
      name: project.name,
      count: project.images.length,
    });
  });

  return categories;
};

// Export generated data
export const galleryImages = generateGalleryImages();
export const categories = generateCategories();
