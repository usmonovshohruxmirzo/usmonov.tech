"use client";

import { Footer } from "@nitrobrain/ui";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { socials } from "@/data/socials";
import { icons } from "./SocialLinks";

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
          .filter((social) => social.id in icons)
          .map((social) => ({
            label: social.label,
            href: social.href,
            icon: icons[social.id as keyof typeof icons],
          }))}
        copyright={`© ${new Date().getFullYear()} ${profile.name}. Built with NitroUI`}
      />
    </div>
  );
}
