export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const roles: Role[] = [
  {
    company: "NitroBrain",
    title: "Full-Stack & Open-Source Engineer",
    period: "Sep 2024 - Present",
    location: "Remote",
    current: true,
    summary:
      "Maintainer of the NitroBrain ecosystem: design system, developer tools, an OS and a learning platform.",
    highlights: [
      "Design and ship NitroUI, a typed React component library with 15 themes and 50+ components.",
      "Lead the architecture of NitroBrain Labs, an LMS built with Next.js and TypeScript.",
      "Own release tooling, CI workflows and developer experience across the organization.",
    ],
    tech: ["TypeScript", "React", "Next.js", "C#", "Lua", "Rust"],
  },
  {
    company: "IT PARK Uzbekistan",
    title: "Full-Stack Software Engineer",
    period: "Oct 2023 - Feb 2025",
    location: "Uzbekistan",
    summary:
      "Built and shipped full-stack product features for one of Central Asia's largest IT ecosystems.",
    highlights: [
      "Delivered end-to-end features across React, Vue and ASP.NET services.",
      "Worked with product and design to turn requirements into accessible interfaces.",
      "Contributed to shared component libraries and internal engineering standards.",
    ],
    tech: ["React", "Vue", "ASP.NET", "TypeScript", "SQL"],
  },
  {
    company: "EPAM Systems",
    title: "JavaScript Developer",
    period: "Apr 2024 - Jun 2024",
    location: "Remote",
    summary:
      "Contributed to enterprise JavaScript delivery in a globally distributed engineering team.",
    highlights: [
      "Implemented front-end features with JavaScript and TypeScript in an Agile team.",
      "Reviewed code and collaborated across time zones with senior engineers.",
      "Strengthened testing and code-quality practices on the project.",
    ],
    tech: ["JavaScript", "TypeScript", "Testing", "Agile"],
  },
  {
    company: "USOFT - Round Umbrella LLC",
    title: "Front-End Engineer",
    period: "Mar 2024 - Apr 2024",
    location: "Uzbekistan",
    summary:
      "Short, focused product engagement building responsive interfaces for a software company.",
    highlights: [
      "Built responsive, component-driven interfaces from design specs.",
      "Improved page performance and cross-browser consistency.",
    ],
    tech: ["JavaScript", "HTML", "CSS", "UI engineering"],
  },
  {
    company: "IT PARK Uzbekistan",
    title: "Front-End Engineer",
    period: "Dec 2021 - Feb 2025",
    location: "Uzbekistan",
    summary:
      "Started my professional journey here - turning designs into production front ends and learning to ship.",
    highlights: [
      "Developed front-end features for multiple internal and public products.",
      "Collaborated with designers on component systems and reusable UI patterns.",
      "Grew from a junior contributor into an engineer trusted with full features.",
    ],
    tech: ["JavaScript", "React", "HTML", "CSS", "Git"],
  },
];
