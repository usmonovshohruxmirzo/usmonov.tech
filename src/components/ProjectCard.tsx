import { Badge, Card } from "@nitrobrain/ui";
import { ArrowUpRight, Code, Cpu, Computer, Github, SmartphoneDevice, Www } from "iconoir-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import type { Project, ProjectCategory } from "@/data/projects";

const categoryMeta: Record<ProjectCategory, { label: string; icon: React.ReactNode }> = {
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

  return (
    <Card
      eyebrow={meta.label}
      icon={meta.icon}
      title={project.name}
      description={project.description}
      href={`/projects/${project.slug}`}
      linkComponent={Link}
      linkLabel={`View ${project.name} project`}
      className="h-full"
      actions={
        <>
          {project.demo ? (
            <ButtonLink href={project.demo} external size="sm" variant="white">
              Live
              <ArrowUpRight aria-hidden="true" />
            </ButtonLink>
          ) : null}
          <ButtonLink
            href={project.href}
            external
            size="sm"
            variant="white"
            appearance="outlined"
            aria-label={`${project.name} on GitHub`}
          >
            <Github aria-hidden="true" />
            GitHub
          </ButtonLink>
        </>
      }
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
    </Card>
  );
}
