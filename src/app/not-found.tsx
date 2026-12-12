"use client";

import { NotFound } from "@nitrobrain/ui";

export default function NotFoundPage() {
  return (
    <div className="mx-auto grid min-h-[60vh] w-full max-w-shell place-items-center px-[var(--gutter)] py-12">
      <NotFound
        code="404"
        title="This page took a wrong turn."
        description="The link may be old or the page may have moved. Let's get you back to something useful."
        homeHref="/"
        homeLabel="Back home"
        fullScreen={false}
        links={[
          {
            label: "Projects",
            href: "/projects",
            description: "Selected work across web, desktop and systems.",
          },
          {
            label: "Experience",
            href: "/experience",
            description: "The career timeline and open-source work.",
          },
          {
            label: "Contact",
            href: "/contact",
            description: "Start a conversation about your project.",
          },
        ]}
      />
    </div>
  );
}
