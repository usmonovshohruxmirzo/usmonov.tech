"use client";

import { Button } from "@nitrobrain/ui";
import Link from "next/link";
import { RefreshDouble } from "iconoir-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-shell flex-col items-start justify-center px-[var(--gutter)] py-16">
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
        Something went wrong
      </span>
      <h1 className="mt-2 text-[clamp(1.8rem,4vw,2.6rem)] font-semibold leading-tight -tracking-[0.04em]">
        This page hit an unexpected error.
      </h1>
      <p className="mt-3 max-w-[56ch] text-[0.95rem] leading-[1.65] text-muted">
        Try again, or head back home and navigate from there.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <Button size="md" onClick={() => reset()}>
          <RefreshDouble fontSize={13} aria-hidden="true" />
          Try again
        </Button>
        <Link
          href="/"
          className="inline-flex h-9 items-center rounded-lg border border-line-strong px-3 text-[13px] font-medium text-soft transition-colors hover:bg-elevated hover:text-foreground ui-focus"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
