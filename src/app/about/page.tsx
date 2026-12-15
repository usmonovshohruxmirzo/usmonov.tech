"use client";

import { Avatar, Badge, Card, Chip, Divider, KeyValueList, Tabs } from "@nitrobrain/ui";
import {
  ArrowUpRight,
  Database,
  Computer,
  SmartphoneDevice,
  Cube,
  Terminal,
} from "iconoir-react";
import { ActionLink } from "@/components/ActionLink";
import { PageIntro } from "@/components/PageIntro";
import { SocialLinks } from "@/components/SocialLinks";
import { principles } from "@/data/principles";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";

const tabIcons = {
  frontend: Computer,
  backend: Database,
  platform: SmartphoneDevice,
  systems: Terminal,
  quality: Cube,
} as const;

const totalSkills = skillGroups.reduce(
  (total, group) =>
    total + group.layers.reduce((count, layer) => count + layer.skills.length, 0),
  0,
);

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-shell px-[var(--gutter)]">
      <PageIntro
        current="About"
        title="About me"
        description="I build software across the stack and across platforms, and I spend my free time on the low-level and tooling problems that make the rest of it possible."
      >
        <SocialLinks className="mt-[22px] flex flex-wrap items-center gap-2" only={["github", "linkedin", "telegram"]} />
      </PageIntro>

      <section className="py-[var(--section-space)]">
        <div className="grid items-start gap-[clamp(2rem,5vw,3.5rem)] min-[769px]:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div className="flex max-w-[66ch] flex-col gap-3.5 [&>p:first-child]:text-soft [&>p]:text-[0.98rem] [&>p]:leading-[1.75] [&>p]:text-muted">
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <aside className="flex flex-col gap-4 min-[901px]:sticky min-[901px]:top-24">
            <div className="flex items-center gap-3.5">
              <Avatar
                src={profile.avatar}
                name={profile.name}
                alt={profile.name}
                size="lg"
              />
              <div>
                <h2 className="text-base font-semibold -tracking-[0.02em]">{profile.name}</h2>
                <p className="mt-[3px] text-[13px] text-muted">{profile.role}</p>
              </div>
            </div>

            <KeyValueList
              items={[
                { key: "Based in", value: "Navoiy, Uzbekistan" },
                { key: "Timezone", value: profile.timezone },
                { key: "Focus", value: "Web, desktop and systems" },
                { key: "Working", value: "Remote and contract" },
                {
                  key: "Email",
                  value: <a href={`mailto:${profile.email}`}>{profile.email}</a>,
                },
              ]}
            />

            <div className="flex flex-wrap gap-1.5">
              <Badge size="sm" variant="success">Open to work</Badge>
              <Badge size="sm" variant="neutral">GMT+5</Badge>
              <Badge size="sm" variant="neutral">Remote</Badge>
            </div>

            <Divider />

            <div className="flex flex-wrap gap-2">
              <ActionLink href="/projects" size="sm">
                See projects
                <ArrowUpRight fontSize={10} aria-hidden="true" />
              </ActionLink>
              <ActionLink href="/contact" size="sm" variant="secondary" appearance="outlined">
                Get in touch
              </ActionLink>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="mb-[22px] flex flex-col items-start justify-between gap-2.5 min-[661px]:flex-row min-[661px]:items-end min-[661px]:gap-6">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">Skills</h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
              A polyglot toolkit chosen per problem. I care less about the
              language and more about the shape of the solution.
            </p>
          </div>
        </div>

        <Tabs
          className="about-skills-tabs max-w-none [&>[role=tabpanel]]:p-6"
          items={skillGroups.map((group) => {
            const Icon = tabIcons[group.id as keyof typeof tabIcons];
            const skillCount = group.layers.reduce(
              (count, layer) => count + layer.skills.length,
              0,
            );
            const trackShare = Math.round((skillCount / totalSkills) * 100);

            return {
              id: group.id,
              label: group.label,
              icon: Icon,
              content: (
                <div className="flex flex-col">
                  <div className="flex flex-col gap-5 min-[761px]:flex-row min-[761px]:items-start min-[761px]:justify-between">
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-inset text-fg-soft [&_svg]:h-[19px] [&_svg]:w-[19px]">
                        <Icon aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[18px] font-medium leading-6 tracking-tight text-fg">
                          {group.label}
                        </h3>
                        <p className="mt-1 max-w-[52ch] text-[13px] leading-5 text-fg-muted">
                          {group.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-start gap-5">
                      <div className="text-left min-[761px]:text-right">
                        <p className="text-[26px] font-medium leading-none tracking-tight tabular-nums text-fg">
                          {skillCount}
                        </p>
                        <p className="mt-1.5 whitespace-nowrap text-[11px] text-fg-subtle">
                          skills in this track
                        </p>
                      </div>
                      <div className="mt-1 h-8 w-px shrink-0 bg-line" aria-hidden="true" />
                      <div className="text-left min-[761px]:text-right">
                        <p className="text-[26px] font-medium leading-none tracking-tight tabular-nums text-fg">
                          {trackShare}%
                        </p>
                        <p className="mt-1.5 whitespace-nowrap text-[11px] text-fg-subtle">
                          of {totalSkills} skills
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 overflow-hidden rounded-xl border border-line">
                    {group.layers.map((layer, index) => (
                      <div
                        key={layer.label}
                        className="grid border-line [&:not(:first-child)]:border-t min-[661px]:grid-cols-[13rem_minmax(0,1fr)]"
                      >
                        <div className="flex items-baseline gap-2 bg-inset px-3.5 pb-0 pt-3 min-[661px]:flex-col min-[661px]:justify-center min-[661px]:gap-0.5 min-[661px]:py-3">
                          <span className="text-[10px] tabular-nums text-fg-subtle">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[12.5px] font-medium tracking-tight text-fg-soft">
                            {layer.label}
                          </span>
                          <span className="hidden text-[11px] leading-4 text-fg-subtle min-[901px]:block">
                            {layer.note}
                          </span>
                        </div>
                        <div className="flex items-start gap-3 px-3.5 py-3">
                          <div className="flex flex-wrap gap-1.5">
                            {layer.skills.map((skill) => (
                              <Chip key={skill} label={skill} variant="outlined" />
                            ))}
                          </div>
                          <span className="ml-auto shrink-0 pt-1 text-[10px] tabular-nums text-fg-subtle">
                            {String(layer.skills.length).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            };
          })}
        />
      </section>

      <section className="py-[var(--section-space)]">
        <div className="mb-[22px] flex flex-col items-start justify-between gap-2.5 min-[661px]:flex-row min-[661px]:items-end min-[661px]:gap-6">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">How I work</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 min-[761px]:grid-cols-3 min-[761px]:gap-8">
          {principles.map((principle) => (
            <Card
              key={principle.title}
              title={principle.title}
              description={principle.body}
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
            <h2 className="text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold -tracking-[0.03em]">Let&apos;s compare notes.</h2>
            <p className="mt-2 max-w-[56ch] text-[14px] leading-[1.65] text-muted">
              Whether it&apos;s a product, a design system or an open-source
              collaboration, I&apos;d like to hear about it.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <ActionLink href="/contact" size="lg">
              Contact me
              <ArrowUpRight fontSize={12} aria-hidden="true" />
            </ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
