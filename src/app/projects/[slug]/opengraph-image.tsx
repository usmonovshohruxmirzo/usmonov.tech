import { profile } from "@/data/profile";
import { projectCategories, projects } from "@/data/projects";
import { ogContentType as contentType, ogSize as size, renderProjectOgImage } from "@/lib/og";

export { contentType, size };

type ImageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateImageMetadata({ params }: ImageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return [
    {
      id: "project",
      alt: project ? `${project.name} - ${profile.name}` : profile.name,
      size,
      contentType,
    },
  ];
}

export default async function Image({ params }: ImageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return renderProjectOgImage({
      name: profile.name,
      tagline: profile.role,
      tech: [],
      category: "Projects",
      year: "",
    });
  }

  const category =
    projectCategories.find((item) => item.id === project.category)?.label ?? "Project";

  return renderProjectOgImage({
    name: project.name,
    tagline: project.tagline,
    tech: project.tech,
    category,
    year: project.year,
  });
}
