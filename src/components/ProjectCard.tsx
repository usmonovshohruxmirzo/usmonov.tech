"use client";

import { Badge, Card } from "@nitrobrain/ui";
import { ArrowUp, Code, Cpu, Computer, SmartphoneDevice, Www } from "iconoir-react";
import type { Project, ProjectCategory } from "@/data/projects";

const categoryMeta: Record<
  ProjectCategory,
  { label: string; icon: React.ReactNode }
> = {
  oss: { label: "Open source", icon: <Code fontSize={18} aria-hidden="true" /> },
  web: { label: "Web", icon: <Www fontSize={18} aria-hidden="true" /> },
  desktop: { label: "Desktop", icon: <Computer fontSize={18} aria-hidden="true" /> },
  systems: { label: "Systems", icon: <Cpu fontSize={18} aria-hidden="true" /> },
  mobile: {
    label: "Mobile",
    icon: <SmartphoneDevice fontSize={18} aria-hidden="true" />,
  },
};

export function ProjectCard({ project }: { project: Project }) {
  const meta = categoryMeta[project.category];

  const openProject = () => {
    window.open(project.href, "_blank", "noopener,noreferrer");
  };

  return (
    <Card
      eyebrow={meta.label}
      icon={meta.icon}
      title={project.name}
      description={project.description}
      buttonLabel="View on GitHub"
      onButtonClick={openProject}
    >
      <div className="flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((tech) => (
          <Badge key={tech} size="sm" variant="neutral">
            {tech}
          </Badge>
        ))}
        {project.tech.length > 4 ? (
          <Badge size="sm" variant="neutral">
            +{project.tech.length - 4}
          </Badge>
        ) : null}
      </div>
      {project.demo ? (
        <a
          className="mt-2.5 inline-flex items-center gap-[5px] text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live demo
          <ArrowUp fontSize={13} aria-hidden="true" />
        </a>
      ) : null}
    </Card>
  );
}
