"use client";

import {
  Accordion,
  Badge,
  Button,
  Divider,
  IconButton,
  KeyValueList,
  Panel,
  StatusDot,
} from "@nitrobrain/ui";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Copy,
  GitFork,
  Play,
  Send,
  X,
} from "lucide-react";
import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { faqs } from "@/data/faqs";
import { profile } from "@/data/profile";
import { socials } from "@/data/socials";

const socialIcons: Record<string, React.ReactNode> = {
  github: <GitFork aria-hidden="true" />,
  linkedin: <BriefcaseBusiness aria-hidden="true" />,
  telegram: <Send aria-hidden="true" />,
  twitter: <X aria-hidden="true" />,
  youtube: <Play aria-hidden="true" />,
  leetcode: (
    <span
      aria-hidden="true"
      className="text-[9px] font-bold -tracking-[0.02em]"
    >
      LC
    </span>
  ),
};

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const openEmail = () => {
    window.location.href = `mailto:${profile.email}`;
  };

  return (
    <div className="mx-auto w-full max-w-shell px-[var(--gutter)]">
      <PageIntro
        current="Contact"
        title="Contact"
        description="Open to product work, design systems and developer-tooling engagements. Tell me what you're building and where it's stuck - I read every message myself."
      >
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
          <Badge variant="success" size="md">
            Available for select work
          </Badge>
          <StatusDot
            variant="online"
            label="Replies within one business day"
          />
        </div>
      </PageIntro>

      <section className="pb-[var(--section-space)] pt-8">
        <div className="grid items-start gap-6 min-[981px]:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] min-[981px]:gap-10">
          <div className="flex min-w-0 flex-col gap-5 min-[981px]:sticky min-[981px]:top-24">
            <Panel
              title="Direct line"
              description={`Usually replies within one working day, ${profile.timezone}.`}
              actions={<StatusDot variant="online" label="Open" />}
              className="[&>header]:px-5 [&>header]:py-4 [&>div]:p-5"
            >
              <div className="flex flex-col gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="block min-w-0 text-[clamp(1rem,2.2vw,1.18rem)] font-semibold leading-[1.35] -tracking-[0.02em] text-foreground transition-colors hover:text-soft [overflow-wrap:anywhere]"
                >
                  {profile.email}
                </a>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    appearance="outlined"
                    onClick={copyEmail}
                  >
                    {copied ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    {copied ? "Copied" : "Copy email"}
                  </Button>
                  <Button size="sm" onClick={openEmail}>
                    Email me
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Button>
                  <span className="sr-only" aria-live="polite">
                    {copied ? "Email address copied to clipboard" : ""}
                  </span>
                </div>
              </div>
            </Panel>

            <KeyValueList
              items={[
                { key: "Based in", value: profile.location },
                { key: "Timezone", value: profile.timezone },
                { key: "Good fit", value: "Product, design systems, tooling" },
                { key: "Working", value: "Remote and contract" },
              ]}
            />

            <div>
              <Divider label="Find me online" />
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {socials.map((social) => {
                  const icon = socialIcons[social.id];
                  if (!icon) return null;

                  return (
                    <IconButton
                      key={social.id}
                      size="sm"
                      label={social.label}
                      icon={icon}
                      onClick={() =>
                        window.open(
                          social.href,
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <Panel className="min-w-0 [&>div]:p-5 sm:[&>div]:p-7">
            <ContactForm />
          </Panel>
        </div>
      </section>

      <section className="border-t border-line py-[var(--section-space)]">
        <div className="grid items-start gap-6 min-[981px]:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] min-[981px]:gap-10">
          <div className="min-[981px]:sticky min-[981px]:top-24">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
              FAQ
            </span>
            <h2 className="mt-2 text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">
              Frequently asked
            </h2>
            <p className="mt-2 max-w-[46ch] text-[0.95rem] leading-[1.65] text-muted">
              A few answers that might save us both an email. If your question
              isn&apos;t here, just ask.
            </p>

            <Panel
              className="mt-5 [&>header]:px-5 [&>header]:py-4 [&>div]:p-4"
              title="Still have a question?"
              description="Send it over and I'll reply personally."
            >
              <Button
                size="sm"
                variant="secondary"
                appearance="outlined"
                onClick={openEmail}
              >
                Email me
                <ArrowUpRight size={13} aria-hidden="true" />
              </Button>
            </Panel>
          </div>

          <Accordion
            items={faqs.map((faq) => ({
              id: faq.id,
              header: faq.header,
              content: faq.content,
            }))}
          />
        </div>
      </section>
    </div>
  );
}
