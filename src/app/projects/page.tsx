import type { Metadata } from "next";
import { ProjectsView } from "./ProjectsView";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Shohruhmirzo Usmonov - NitroUI, NitroOS, NitroVim and more open-source tools, plus packages published on npm, NuGet and PyPI.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
