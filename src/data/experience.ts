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
    location: "Uzbekistan · Hybrid",
    summary:
      "Worked across front-end and back-end development, building application features and contributing to software products.",
    highlights: [
      "Developed full-stack features using C#, ASP.NET, React, and Vue.",
      "Worked with relational databases, APIs, and application architecture.",
      "Built desktop and web application functionality using modern development practices.",
    ],
    tech: ["C#", "ASP.NET", "WinForms", "React", "Vue", "SQL"],
  },
  {
    company: "IT PARK Uzbekistan",
    title: "Front-End Engineer & Instructor",
    period: "Dec 2021 - Feb 2025",
    location: "Navoiy, Uzbekistan · On-site",
    summary:
      "Started my professional journey here, developing modern front-end applications while teaching and mentoring aspiring developers.",
    highlights: [
      "Developed and maintained responsive, accessible front-end applications using HTML5, CSS3, JavaScript, TypeScript, and React.",
      "Contributed to UI component development and UX decisions, following modern web standards and best practices.",
      "Taught Front-End Development courses, mentoring 100+ students in core web technologies.",
      "Provided academic support, conducted code reviews, and guided students throughout their learning journey.",
    ],
    tech: ["JavaScript", "TypeScript", "React", "HTML5", "CSS3", "Git", "Teaching"],
  },
  {
    company: "EPAM Systems",
    title: "JavaScript Developer Intern",
    period: "Apr 2024 - Jun 2024",
    location: "Remote",
    summary:
      "Completed a remote JavaScript development internship focused on practical front-end development and enterprise software engineering.",
    highlights: [
      "Developed front-end features using JavaScript and TypeScript.",
      "Practiced writing maintainable, structured JavaScript code.",
      "Strengthened testing skills and code-quality practices.",
    ],
    tech: ["JavaScript", "TypeScript", "Testing"],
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
  }
];
