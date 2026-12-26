import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { profile } from "@/data/profile";
import { projectCategories, projects } from "@/data/projects";
import { ProjectView } from "./ProjectView";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} - ${profile.name}`,
      description: project.description,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const category =
    projectCategories.find((item) => item.id === project.category)?.label ?? "Project";

  const related = [
    ...projects.filter((item) => item.slug !== project.slug && item.category === project.category),
    ...projects.filter((item) => item.slug !== project.slug && item.category !== project.category),
  ].slice(0, 3);

  return <ProjectView project={project} category={category} related={related} />;
}
