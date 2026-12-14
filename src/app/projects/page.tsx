"use client";

import { SegmentedControl } from "@nitrobrain/ui";
import { ArrowUpRight, GitFork } from "lucide-react";
import { useState } from "react";
import { ActionLink } from "@/components/ActionLink";
import { PageIntro } from "@/components/PageIntro";
import { ProjectCard } from "@/components/ProjectCard";
import { profile } from "@/data/profile";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/projects";

type Filter = "all" | ProjectCategory;

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="mx-auto w-full max-w-shell px-[var(--gutter)]">
      <PageIntro
        current="Projects"
        title="Projects"
        description="A focused set of things I have built and maintain, from a React design system to an operating system. The rest lives on GitHub."
      />

      <section className="pb-[var(--section-space)] pt-6">
        <div className="mb-[22px] flex flex-wrap items-center justify-between gap-3.5">
          <div className="max-w-full overflow-x-auto pb-0.5 [&>div]:whitespace-nowrap" style={{ scrollbarWidth: "none" }}>
            <SegmentedControl
              items={projectCategories.map((category) => ({
                id: category.id,
                label: category.label,
              }))}
              value={filter}
              onChange={(id) => setFilter(id as Filter)}
              label="Filter projects by category"
            />
          </div>
          <span className="text-[12.5px] text-subtle">
            {visible.length} of {projects.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[661px]:grid-cols-2 min-[861px]:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-line pt-9 min-[761px]:flex-row min-[761px]:items-center">
          <div>
            <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold -tracking-[0.03em]">More on GitHub</h2>
            <p className="mt-2 max-w-[56ch] text-[14px] leading-[1.65] text-muted">
              Experiments, language tools and low-level side projects live on
              GitHub. Browse the repositories or open an issue.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              className="inline-flex items-center gap-[5px] text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitFork size={15} aria-hidden="true" />
              github.com/usmonovshohruxmirzo
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <ActionLink href="/contact" size="lg">
              Work with me
              <ArrowUpRight size={15} aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
