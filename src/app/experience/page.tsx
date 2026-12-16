import type { Metadata } from "next";
import { ExperienceView } from "./ExperienceView";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Career timeline of Shohruhmirzo Usmonov - full-stack and open-source engineering at NitroBrain, IT PARK Uzbekistan and EPAM Systems.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <ExperienceView />;
}
