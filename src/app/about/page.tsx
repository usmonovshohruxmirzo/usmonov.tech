import type { Metadata } from "next";
import { AboutView } from "./AboutView";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Shohruhmirzo Usmonov - a full-stack software engineer from Navoiy, Uzbekistan working across web, mobile, desktop and systems software.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
