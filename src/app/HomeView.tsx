"use client";

import { Avatar, Badge, Card, KeyValueList, NumberTicker } from "@nitrobrain/ui";
import { ArrowRight, ArrowUpRight } from "iconoir-react";
import Link from "next/link";
import { ActionLink } from "@/components/ActionLink";
import { ProjectCard } from "@/components/ProjectCard";
import { SocialLinks } from "@/components/SocialLinks";
import { totalPackages } from "@/data/packages";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const featured = projects.filter((project) => project.featured).slice(0, 3);

const focusAreas = [
  {
    title: "Product engineering",
    body: "Full-stack features from interface to data model: typed React front ends, clean APIs and the details that make a product feel finished.",
  },
  {
    title: "Design systems and tooling",
    body: "Component libraries and developer tools that make the next feature cheaper to build than the last one.",
  },
  {
    title: "Open-source maintainership",
    body: "Architecture, releases and documentation for NitroBrain and its projects, including NitroUI, NitroVim and NitroOS.",
  },
];

export function HomeView() {
  return (
    <div className="mx-auto w-full max-w-shell px-[var(--gutter)]">
      <section className="grid items-center gap-[clamp(2rem,5vw,3.5rem)] pb-4 pt-[clamp(2.5rem,5vw,4rem)] min-[981px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <Badge variant="success" size="md">
            {profile.availability}
          </Badge>

          <h1 className="mt-[18px] text-[clamp(2.3rem,5.2vw,3.7rem)] font-semibold leading-[1.02] -tracking-[0.05em] text-balance">
            Shohruhmirzo Usmonov
          </h1>
          <p className="mt-2.5 text-[1.08rem] font-medium text-soft">
            Full-Stack Software Engineer
          </p>
          <p className="mt-3.5 max-w-[56ch] text-base leading-[1.7] text-muted">
            {profile.tagline}
          </p>

          <div className="mt-[26px] flex flex-wrap items-center gap-2.5">
            <ActionLink href="/projects" size="lg">
              View projects
            </ActionLink>
            <ActionLink href="/contact" size="lg" variant="secondary" appearance="outlined">
              Contact me
            </ActionLink>
          </div>

          <SocialLinks className="mt-[22px] flex flex-wrap items-center gap-2" />
        </div>

        <aside className="flex min-w-0 max-w-[620px] flex-col gap-4 min-[981px]:max-w-none">
          <div className="flex items-center gap-3.5">
            <Avatar src={profile.avatar} name={profile.name} alt={profile.name} size="lg" />
            <div>
              <h2 className="text-base font-semibold -tracking-[0.02em]">{profile.name}</h2>
              <p className="mt-[3px] text-[13px] text-muted">{profile.location}</p>
            </div>
          </div>

          <KeyValueList
            items={[
              { key: "Role", value: "Full-Stack Software Engineer" },
              { key: "Based in", value: profile.location },
              { key: "Timezone", value: profile.timezone },
              {
                key: "Email",
                value: <a href={`mailto:${profile.email}`}>{profile.email}</a>,
              },
            ]}
          />

          <div className="flex flex-wrap gap-1.5">
            <Badge size="sm" variant="neutral">
              NitroUI
            </Badge>
            <Badge size="sm" variant="neutral">
              NitroOS
            </Badge>
            <Badge size="sm" variant="neutral">
              NitroVim
            </Badge>
            <Badge size="sm" variant="neutral">
              NitroBrain Labs
            </Badge>
          </div>

          <a
            className="inline-flex items-center gap-[5px] text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub profile
            <ArrowUpRight fontSize={10} aria-hidden="true" />
          </a>
        </aside>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="grid grid-cols-1 gap-2.5 min-[521px]:grid-cols-2 min-[861px]:grid-cols-4">
          <NumberTicker value={5} suffix="+" label="Years shipping software" />
          <NumberTicker value={projects.length} label="Projects built" />
          <NumberTicker value={totalPackages} label="Published packages" />
          <NumberTicker value={9} label="Languages in the toolbox" />
        </div>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="mb-[22px] flex flex-col items-start justify-between gap-2.5 min-[661px]:flex-row min-[661px]:items-end min-[661px]:gap-6">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">
              Selected projects
            </h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
              A focused set of things I build and maintain. More repositories are available on
              GitHub.
            </p>
          </div>
          <Link
            className="inline-flex items-center gap-[5px] text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
            href="/projects"
          >
            All projects
            <ArrowRight fontSize={12} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[661px]:grid-cols-2 min-[861px]:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="mb-[22px] flex flex-col items-start justify-between gap-2.5 min-[661px]:flex-row min-[661px]:items-end min-[661px]:gap-6">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">
              What I do
            </h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
              I work across the stack and across platforms, with a preference for owning the whole
              feature rather than one slice of it.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-3 min-[761px]:gap-8">
          {focusAreas.map((area) => (
            <Card
              key={area.title}
              title={area.title}
              description={area.body}
              variant="gradient"
              buttonLabel=""
              className="h-full [&>div>div:last-child]:hidden"
            />
          ))}
        </div>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-line pt-9 min-[761px]:flex-row min-[761px]:items-center">
          <div>
            <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold -tracking-[0.03em]">
              Have something worth building?
            </h2>
            <p className="mt-2 max-w-[56ch] text-[14px] leading-[1.65] text-muted">
              I&apos;m open to full-time roles, contract work, design systems and developer-tooling
              engagements. Tell me what you&apos;re making.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <ActionLink href="/contact" size="lg">
              Start a conversation
              <ArrowRight fontSize={12} aria-hidden="true" />
            </ActionLink>
            <a
              className="inline-flex items-center gap-[5px] text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
