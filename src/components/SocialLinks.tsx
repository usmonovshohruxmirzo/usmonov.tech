"use client";

import { BriefcaseBusiness, GitFork, Play, Send, X } from "lucide-react";
import { socials } from "@/data/profile";

const icons = {
  github: <GitFork size={17} aria-hidden="true" />,
  linkedin: <BriefcaseBusiness size={17} aria-hidden="true" />,
  telegram: <Send size={17} aria-hidden="true" />,
  twitter: <X size={17} aria-hidden="true" />,
  youtube: <Play size={17} aria-hidden="true" />,
  leetcode: (
    <span className="inline-flex items-center justify-center text-[9px] font-bold -tracking-[0.02em]" aria-hidden="true">
      LC
    </span>
  ),
} as const;

export function SocialLinks({
  only,
  className,
  children,
}: {
  only?: Array<keyof typeof icons>;
  className?: string;
  children?: React.ReactNode;
}) {
  const items = only
    ? socials.filter((social) => only.includes(social.id as keyof typeof icons))
    : socials.filter((social) => social.id in icons);

  return (
    <div className={className ?? "mt-[22px] flex flex-wrap items-center gap-2"}>
      {children}
      {items.map((social) => (
        <a
          key={social.id}
          className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:bg-elevated hover:text-foreground"
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          title={social.label}
        >
          {icons[social.id as keyof typeof icons]}
        </a>
      ))}
    </div>
  );
}
