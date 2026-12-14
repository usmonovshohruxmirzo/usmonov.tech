"use client";

import {
  Alert,
  Button,
  Divider,
  Form,
  FormActions,
  FormRow,
  Input,
  Textarea,
} from "@nitrobrain/ui";
import { Lock, MessageSquare, Send } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";

type Fields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialFields: Fields = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sent, setSent] = useState(false);

  const update = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSent(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Fields> = {};
    if (!fields.name.trim()) nextErrors.name = "Tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      nextErrors.email = "A valid email address, please.";
    }
    if (!fields.message.trim() || fields.message.trim().length < 12) {
      nextErrors.message = "A little more detail helps (12+ characters).";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(
      fields.subject.trim() || `Hello from ${fields.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Hi Shohruhmirzo,\n\n${fields.message.trim()}\n\n- ${fields.name.trim()}\n${fields.email.trim()}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <Form className="flex w-full flex-col" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
          <MessageSquare size={12} aria-hidden="true" />
          Project inquiry
        </span>
        <h2 className="text-[clamp(1.35rem,2.4vw,1.7rem)] font-semibold leading-[1.15] -tracking-[0.03em]">
          Tell me what you&apos;re building
        </h2>
        <p className="max-w-[52ch] text-[0.93rem] leading-[1.65] text-muted">
          A little context goes a long way: what it is, where you&apos;re stuck,
          and the timeline you have in mind.
        </p>
      </div>

      <FormRow columns={2} className="mt-7">
        <Input
          id="contact-name"
          label="Your name"
          placeholder="Ada Lovelace"
          value={fields.name}
          onChange={(event) => update("name", event.target.value)}
          error={Boolean(errors.name)}
          errorMessage={errors.name}
          autoComplete="name"
        />
        <Input
          id="contact-email"
          type="email"
          label="Email"
          placeholder="you@company.com"
          value={fields.email}
          onChange={(event) => update("email", event.target.value)}
          error={Boolean(errors.email)}
          errorMessage={errors.email}
          autoComplete="email"
        />
        <div className="sm:col-span-2">
          <Input
            id="contact-subject"
            label="Subject (optional)"
            placeholder="Product build, design system, open source…"
            value={fields.subject}
            onChange={(event) => update("subject", event.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="sm:col-span-2">
          <Textarea
            id="contact-message"
            label="Message"
            placeholder="What are you building, and where do you need help?"
            rows={6}
            maxLength={2000}
            showCount
            value={fields.message}
            onChange={(event) => update("message", event.target.value)}
            error={Boolean(errors.message)}
            errorMessage={errors.message}
          />
        </div>
      </FormRow>

      <div aria-live="polite">
        {sent ? (
          <Alert
            className="mt-5"
            variant="success"
            title="Your email draft is ready"
          >
            Your mail app should be open with the message prefilled. If nothing
            happened, write to{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.
          </Alert>
        ) : null}
      </div>

      <Divider className="mt-6" />

      <FormActions align="between" className="mt-1">
        <p className="flex items-start gap-2 text-[11.5px] leading-[1.5] text-subtle min-[661px]:max-w-[44ch]">
          <Lock size={13} className="mt-px shrink-0" aria-hidden="true" />
          <span>
            This opens your email client with everything prefilled - no data
            ever leaves this page.
          </span>
        </p>
        <Button
          type="submit"
          size="lg"
          className="w-full shrink-0 min-[661px]:w-auto"
        >
          Send message
          <Send size={15} aria-hidden="true" />
        </Button>
      </FormActions>
    </Form>
  );
}
