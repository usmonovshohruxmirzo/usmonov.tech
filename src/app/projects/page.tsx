"use client";

import { Badge, Button, Chip, EmptyState, SegmentedControl } from "@nitrobrain/ui";
import { ArrowUpRight, BoxIso, Github, Package, Page, Search } from "iconoir-react";
import { useState } from "react";
import { ActionLink } from "@/components/ActionLink";
import { PageIntro } from "@/components/PageIntro";
import { ProjectCard } from "@/components/ProjectCard";
import { packageRegistries, totalPackages } from "@/data/packages";
import { profile } from "@/data/profile";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/projects";

type Filter = "all" | ProjectCategory;

const registryIcons: Record<string, React.ElementType> = {
  npm: Package,
  NuGet: BoxIso,
  PyPI: Page,
};

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const activeLabel =
    projectCategories.find((category) => category.id === filter)?.label ?? "This category";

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

        {visible.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 min-[661px]:grid-cols-2 min-[861px]:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Search fontSize={20} aria-hidden="true" />}
            title={`No ${activeLabel.toLowerCase()} projects yet`}
            description="Nothing shipped in this category so far. Explore the full archive, or browse the code on GitHub."
            action={
              <div className="flex flex-wrap items-center justify-center gap-2">
                <Button size="sm" variant="primary" onClick={() => setFilter("all")}>
                  Show all work
                </Button>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" appearance="outlined" variant="secondary">
                    View GitHub
                    <ArrowUpRight fontSize={12} aria-hidden="true" />
                  </Button>
                </a>
              </div>
            }
          />
        )}
      </section>

      <section className="py-[var(--section-space)]">
        <div className="mb-[22px] flex flex-col items-start justify-between gap-2.5 min-[661px]:flex-row min-[661px]:items-end min-[661px]:gap-6">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">Published packages</h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
              Libraries and tools published to npm, NuGet and PyPI under my
              handles. Each package links to its registry page.
            </p>
          </div>
          <Badge size="sm" variant="neutral">
            {totalPackages} packages
          </Badge>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line">
          {packageRegistries.map((registry) => {
            const Icon = registryIcons[registry.registry] ?? Package;

            return (
              <div
                key={registry.id}
                className="grid border-line [&:not(:first-child)]:border-t min-[761px]:grid-cols-[15rem_minmax(0,1fr)]"
              >
                <div className="flex items-center justify-between gap-3 bg-inset px-4 py-3 min-[761px]:flex-col min-[761px]:items-start min-[761px]:justify-center min-[761px]:gap-1 min-[761px]:py-3.5">
                  <div className="flex items-center gap-2">
                    <Icon fontSize={15} aria-hidden="true" className="text-fg-subtle" />
                    <span className="text-[12.5px] font-medium tracking-tight text-fg-soft">
                      {registry.registry}
                    </span>
                  </div>
                  <a
                    className="inline-flex items-center gap-1 text-[11px] text-fg-subtle underline-offset-3 transition-colors hover:text-fg hover:underline"
                    href={registry.profileHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {registry.handle}
                    <ArrowUpRight fontSize={9} aria-hidden="true" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 px-4 py-3">
                  {registry.packages.map((pkg) => (
                    <a
                      key={pkg.name}
                      className="rounded-lg ui-focus"
                      href={pkg.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={pkg.description}
                      aria-label={`${pkg.name} on ${registry.registry}`}
                    >
                      <Chip label={pkg.name} variant="outlined" />
                    </a>
                  ))}
                  <span className="ml-auto shrink-0 pl-2 text-[10px] tabular-nums text-fg-subtle">
                    {String(registry.packages.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            );
          })}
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
              <Github aria-hidden="true" />
              github.com/usmonovshohruxmirzo
              <ArrowUpRight fontSize={10} aria-hidden="true" />
            </a>
            <ActionLink href="/contact" size="lg">
              Work with me
            </ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
