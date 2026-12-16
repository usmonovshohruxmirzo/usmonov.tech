"use client";

import { Card, NumberTicker, Timeline } from "@nitrobrain/ui";
import { Code, Cpu, Terminal, Building, ArrowUpRight } from "iconoir-react";
import { ActionLink } from "@/components/ActionLink";
import { PageIntro } from "@/components/PageIntro";
import { roles } from "@/data/experience";
import { projects } from "@/data/projects";
import { openSource } from "@/data/open-source";
import { profile } from "@/data/profile";

const ossIcons = [
  <Code fontSize={18} aria-hidden="true" key="code" />,
  <Terminal fontSize={18} aria-hidden="true" key="terminal" />,
  <Cpu fontSize={18} aria-hidden="true" key="cpu" />,
  <Building fontSize={18} aria-hidden="true" key="buildings" />,
];

export function ExperienceView() {
  return (
    <div className="mx-auto w-full max-w-shell px-[var(--gutter)]">
      <PageIntro
        current="Experience"
        title="Experience"
        description="From front-end work at IT PARK to maintaining an open-source ecosystem. Here is the path so far."
      >
        <a
          className="inline-flex items-center gap-[5px] text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          Full history on LinkedIn
          <ArrowUpRight fontSize={10} aria-hidden="true" />
        </a>
      </PageIntro>

      <section className="pb-[var(--section-space)] pt-6">
        <div className="grid grid-cols-1 gap-2.5 min-[521px]:grid-cols-2 min-[861px]:grid-cols-4">
          <NumberTicker value={5} suffix="+" label="Years of experience" />
          <NumberTicker value={roles.length} label="Roles and teams" />
          <NumberTicker value={projects.length} label="Projects built & maintained" />
          <NumberTicker value={9} label="Languages in the toolbox" />
        </div>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="mb-[22px] flex flex-col items-start justify-between gap-2.5 min-[661px]:flex-row min-[661px]:items-end min-[661px]:gap-6">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">
              Career
            </h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
              Product teams and open source, with a bias toward owning the whole feature rather than
              one slice of it.
            </p>
          </div>
        </div>

        <Timeline
          items={roles.map((role) => ({
            id: `${role.company}-${role.period}`,
            title: role.title,
            subtitle: role.company,
            meta: role.location,
            timestamp: role.period,
            current: role.current,
            description: role.summary,
            bullets: role.highlights,
            tags: role.tech,
          }))}
        />
      </section>

      <section className="py-[var(--section-space)]">
        <div className="mb-[22px] flex flex-col items-start justify-between gap-2.5 min-[661px]:flex-row min-[661px]:items-end min-[661px]:gap-6">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">
              Open source
            </h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
              I maintain NitroBrain and its projects. Most began as tools I wanted for myself, then
              became useful to other people.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[661px]:grid-cols-2">
          {openSource.map((item, index) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title} on GitHub`}
              className="block h-full min-w-0 rounded-2xl ui-focus"
            >
              <Card
                eyebrow={item.timestamp}
                icon={ossIcons[index % ossIcons.length]}
                title={item.title}
                description={item.description}
                buttonLabel=""
                className="h-full"
              />
            </a>
          ))}
        </div>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-line pt-9 min-[761px]:flex-row min-[761px]:items-center">
          <div>
            <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold -tracking-[0.03em]">
              What&apos;s next
            </h2>
            <p className="mt-2 max-w-[56ch] text-[14px] leading-[1.65] text-muted">
              I&apos;m looking for a team where I can own meaningful product work and keep building
              tools along the way.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <ActionLink href="/contact" size="lg">
              Let&apos;s talk
              <ArrowUpRight fontSize={12} aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
