"use client";

import { Alert, Button, Input, Textarea } from "@nitrobrain/ui";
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
    <form className="ui-surface flex flex-col gap-5 p-5 sm:p-6" onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 gap-4 min-[661px]:grid-cols-2">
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
        <div className="min-[661px]:col-span-2">
          <Input
            id="contact-subject"
            label="Subject"
            placeholder="Product build, design system, open source…"
            value={fields.subject}
            onChange={(event) => update("subject", event.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="min-[661px]:col-span-2">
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
      </div>

      {sent ? (
        <div className="flex flex-col gap-2.5">
          <Alert variant="success" title="Your email draft is ready">
            Your mail app should be open with the message prefilled. If nothing
            happened, write to{" "}
            <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.
          </Alert>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3.5">
        <p className="max-w-[42ch] text-[11.5px] leading-[1.5] text-subtle">
          This opens your email client with everything prefilled - no data ever
          leaves this page.
        </p>
        <Button type="submit" size="lg">
          Send message
        </Button>
      </div>
    </form>
  );
}
