import type { Metadata } from "next";
import { ContactView } from "./ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Shohruhmirzo Usmonov for full-time roles, contract work, design systems and developer tooling.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactView />;
}
