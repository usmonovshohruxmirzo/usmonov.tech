"use client";

import { Footer } from "@nitrobrain/ui";
import { BriefcaseBusiness, GitFork, Play, Send, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { socials } from "@/data/socials";

const iconFor = {
  github: <GitFork size={17} aria-hidden="true" />,
  linkedin: <BriefcaseBusiness size={17} aria-hidden="true" />,
  telegram: <Send size={17} aria-hidden="true" />,
  twitter: <X size={17} aria-hidden="true" />,
  youtube: <Play size={17} aria-hidden="true" />,
  leetcode: (
    <span aria-hidden="true" className="inline-flex items-center justify-center text-[9px] font-bold -tracking-[0.02em]">
      LC
    </span>
  ),
} as const;

export function SiteFooter() {
  const featured = projects.filter((project) => project.featured);

  return (
    <div className="mx-auto mt-[clamp(3rem,6vw,4.5rem)] w-full max-w-shell pb-6 px-[var(--gutter)]">
      <Footer
        brand={<span className="text-[15px] font-semibold -tracking-[0.02em]">{profile.name}</span>}
        description="Full-stack software engineer building web, mobile, desktop and systems software. Maintainer of NitroBrain and the Nitro open-source family."
        status={{ label: "Available for select work", variant: "success" }}
        sections={[
          {
            title: "Pages",
            links: navigation.map((item) => ({
              label: item.label,
              href: item.href,
            })),
          },
          {
            title: "Selected work",
            links: featured.map((project) => ({
              label: project.name,
              href: project.href,
              external: true,
            })),
          },
          {
            title: "Links",
            links: [
              { label: "Email", href: `mailto:${profile.email}` },
              { label: "GitHub", href: profile.github, external: true },
              { label: "LinkedIn", href: profile.linkedin, external: true },
              { label: "usmonov.tech", href: profile.website, external: true },
            ],
          },
        ]}
        socials={socials
          .filter((social) => social.id in iconFor)
          .map((social) => ({
            label: social.label,
            href: social.href,
            icon: iconFor[social.id as keyof typeof iconFor],
          }))}
        copyright={`© ${new Date().getFullYear()}. Built with NitroUI`}
      />
    </div>
  );
}
