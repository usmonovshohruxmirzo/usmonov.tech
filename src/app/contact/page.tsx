"use client";

import { Accordion, Badge, Button, Divider, KeyValueList } from "@nitrobrain/ui";
import { ArrowUpRight, Copy } from "lucide-react";
import { useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { SocialLinks } from "@/components/SocialLinks";
import { faqs, profile } from "@/data/profile";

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

  return (
    <div className="mx-auto w-full max-w-shell px-[var(--gutter)]">
      <PageIntro
        current="Contact"
        title="Contact"
        description="Open to product work, design systems and developer-tooling engagements. Tell me what you are making and where it is stuck."
      >
        <Badge variant="success" size="md">
          Available for select work
        </Badge>
      </PageIntro>

      <section className="pb-[var(--section-space)] pt-6">
        <div className="grid items-start gap-8 min-[769px]:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.2fr)] min-[769px]:gap-[clamp(2rem,4vw,3.5rem)]">
          <div className="flex flex-col gap-5 min-[769px]:sticky min-[769px]:top-24">
            <div>
              <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">Direct lines</h2>
              <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
                Email is the best way to reach me. I usually reply within one
                working day, GMT+5.
              </p>
            </div>

            <KeyValueList
              items={[
                {
                  key: "Email",
                  value: (
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  ),
                },
                { key: "Location", value: "Navoiy, Uzbekistan" },
                { key: "Timezone", value: profile.timezone },
                { key: "Good fit", value: "Product, design systems, tooling" },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                size="sm"
                variant="secondary"
                appearance="outlined"
                onClick={copyEmail}
              >
                <Copy size={14} aria-hidden="true" />
                {copied ? "Copied" : "Copy email"}
              </Button>
              <a
                className="inline-flex items-center gap-[5px] text-[13px] font-medium text-soft underline-offset-3 transition-colors hover:text-foreground hover:underline"
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                usmonov.dev
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <Divider label="Find me online" />
            <SocialLinks className="mt-[22px] flex flex-wrap items-center gap-2" />
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="py-[var(--section-space)]">
        <div className="grid items-start gap-[clamp(2rem,5vw,3.5rem)] min-[769px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h2 className="text-[clamp(1.45rem,2.6vw,1.95rem)] font-semibold leading-[1.15] -tracking-[0.03em]">Frequently asked</h2>
            <p className="mt-2 max-w-[60ch] text-[0.95rem] leading-[1.65] text-muted">
              A few answers that might save us both an email. Anything else, just
              ask.
            </p>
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
