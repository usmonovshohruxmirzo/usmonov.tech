"use client";

import { Breadcrumbs } from "@nitrobrain/ui";
import { Home } from "iconoir-react";

type PageIntroProps = {
  title: React.ReactNode;
  description: string;
  current: string;
  children?: React.ReactNode;
};

export function PageIntro({ title, description, current, children }: PageIntroProps) {
  return (
    <header className="max-w-[860px] pb-0 pt-[clamp(2rem,4vw,3rem)]">
      <Breadcrumbs
        items={[{ label: "Home", href: "/", icon: Home }, { label: current }]}
        className="mb-5"
      />
      <h1 className="text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.06] -tracking-[0.04em]">
        {title}
      </h1>
      <p className="mt-3.5 max-w-[64ch] text-base leading-[1.7] text-muted">{description}</p>
      {children ? <div className="mt-5 flex flex-wrap items-center gap-2.5">{children}</div> : null}
    </header>
  );
}
