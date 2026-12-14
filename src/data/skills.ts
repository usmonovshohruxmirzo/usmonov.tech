export type SkillGroup = {
  id: string;
  label: string;
  summary: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Front end",
    summary:
      "Interfaces that feel fast, accessible and deliberate - from marketing sites to complex product UI.",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue.js",
      "Astro",
      "SASS",
      "Tailwind CSS",
      "shadcn/ui",
      "Blazor",
    ],
  },
  {
    id: "backend",
    label: "Back end",
    summary:
      "APIs and data layers built for clarity and change: typed contracts, sane boundaries, tested behavior.",
    skills: [
      "ASP.NET",
      "Express.js",
      "Django",
      "Django REST",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Firebase",
      "REST APIs",
    ],
  },
  {
    id: "platform",
    label: "Mobile & desktop",
    summary:
      "One engineer, many screens - cross-platform apps that share logic without sharing compromise.",
    skills: [
      "React Native",
      "Expo",
      "Electron",
      ".NET MAUI",
      "Avalonia",
      "Windows Forms",
      "C#",
    ],
  },
  {
    id: "systems",
    label: "Systems & DevOps",
    summary:
      "The layer underneath: terminals, kernels, containers and pipelines that make shipping repeatable.",
    skills: [
      "C",
      "C#",
      "Rust",
      "Python",
      "Lua",
      "Java",
      "R",
      "Neovim",
      "Linux",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
    ],
  },
  {
    id: "quality",
    label: "Testing & 3D",
    summary:
      "Confidence before release, and the occasional shader - because correctness and craft both matter.",
    skills: [
      "Jest",
      "Pytest",
      "Playwright",
      "Selenium",
      "xUnit",
      "Three.js",
      "WebGL",
      "Blender",
      "Unity",
    ],
  },
];
