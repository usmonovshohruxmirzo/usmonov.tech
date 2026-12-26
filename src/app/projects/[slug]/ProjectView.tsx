"use client";

import { Badge, Carousel, Chip, KeyValueList, Panel } from "@nitrobrain/ui";
import { ArrowLeft, ArrowUpRight, Github } from "iconoir-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { PageIntro } from "@/components/PageIntro";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/data/projects";

type ProjectViewProps = {
  project: Project;
  category: string;
  related: Project[];
};

export function ProjectView({ project, category, related }: ProjectViewProps) {
  return (
    <div className="mx-auto w-full max-w-shell px-[var(--gutter)]">
      <Link
        className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
        href="/projects"
      >
        <ArrowLeft fontSize={13} aria-hidden="true" />
        All projects
      </Link>

      <PageIntro current={project.name} title={project.name} description={project.tagline}>
        <Badge size="md" variant="neutral">
          {category}
        </Badge>
        <Badge size="md" variant="neutral">
          {project.year}
        </Badge>
        {project.demo ? (
          <ButtonLink href={project.demo} external size="sm" variant="white">
            Live
            <ArrowUpRight aria-hidden="true" />
          </ButtonLink>
        ) : null}
      </PageIntro>

      {project.images?.length != 0 && project.images?.length ? (
        <section className="pt-[var(--section-space)]">
          <Carousel
            fullWidth
            label={`${project.name} images`}
            autoSlide
            className="rounded-2xl"
            items={project.images.map((image) => (
              <figure key={image.src} className="relative aspect-[16/9] w-full bg-inset">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1120px) 1120px, 100vw"
                />
              </figure>
            ))}
          />
        </section>
      ) : null}

      <section className="grid items-start gap-5 py-[var(--section-space)] min-[901px]:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] min-[901px]:gap-10">
        <div className="flex min-w-0 flex-col gap-8">
          <div>
            <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold -tracking-[0.03em]">
              Overview
            </h2>
            <p className="mt-3 max-w-[72ch] text-[0.98rem] leading-[1.75] text-muted">
              {project.description}
            </p>
          </div>

          <div>
            <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold -tracking-[0.03em]">
              Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <Chip key={tech} label={tech} variant="outlined" />
              ))}
            </div>
          </div>
        </div>

        <Panel title="Project details" description="Repository and release information.">
          <KeyValueList
            items={[
              { key: "Category", value: category },
              { key: "Year", value: project.year },
              { key: "Organization", value: project.org ?? "Personal project" },
              {
                key: "Source",
                value: (
                  <ButtonLink
                    href={project.href}
                    external
                    size="sm"
                    variant="primary"
                    appearance="outlined"
                  >
                    <Github aria-hidden="true" />
                    GitHub
                  </ButtonLink>
                ),
              },
              ...(project.demo
                ? [
                    {
                      key: "Live",
                      value: (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          Visit site
                        </a>
                      ),
                    },
                  ]
                : []),
            ]}
          />
        </Panel>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="mb-[22px] flex flex-col items-start justify-between gap-2.5 min-[661px]:flex-row min-[661px]:items-end min-[661px]:gap-6">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">
              More projects
            </h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
              Other things I have built and maintain.
            </p>
          </div>
          <Link
            className="inline-flex items-center gap-[5px] text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
            href="/projects"
          >
            All projects
            <ArrowUpRight fontSize={12} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[661px]:grid-cols-2 min-[861px]:grid-cols-3">
          {related.map((item) => (
            <ProjectCard key={item.slug} project={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
