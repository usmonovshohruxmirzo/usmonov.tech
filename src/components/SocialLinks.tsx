"use client";

import React from "react";
import { socials } from "@/data/socials";
import { Github, Code, Telegram, Linkedin, Twitter, Youtube } from "iconoir-react";
import Link from "next/link";

export const icons: Record<string, React.ReactNode> = {
  github: <Github fontSize={12} aria-hidden="true" />,
  linkedin: <Linkedin fontSize={12} aria-hidden="true" />,
  telegram: <Telegram fontSize={12} aria-hidden="true" />,
  twitter: <Twitter fontSize={12} aria-hidden="true" />,
  youtube: <Youtube fontSize={12} aria-hidden="true" />,
  leetcode: <Code fontSize={12} aria-hidden="true" />,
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
        <Link
          key={social.id}
          className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:bg-elevated hover:text-foreground"
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          title={social.label}
        >
          {icons[social.id as keyof typeof icons]}
        </Link>
      ))}
    </div>
  );
}
