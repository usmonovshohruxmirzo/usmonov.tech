export type SkillLayer = {
  label: string;
  note: string;
  skills: string[];
};

export type SkillGroup = {
  id: string;
  label: string;
  summary: string;
  layers: SkillLayer[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Front end",
    summary:
      "Interfaces that feel fast, accessible and deliberate - from marketing sites to complex product UI.",
    layers: [
      {
        label: "Interface",
        note: "Markup, styling and UI primitives",
        skills: ["HTML5", "CSS3", "SASS", "Tailwind CSS", "shadcn/ui"],
      },
      {
        label: "Behavior",
        note: "Language-level logic and typing",
        skills: ["JavaScript", "TypeScript"],
      },
      {
        label: "Frameworks",
        note: "Application structure and rendering",
        skills: ["React", "Next.js", "Vue.js", "Astro", "Blazor"],
      },
    ],
  },
  {
    id: "backend",
    label: "Back end",
    summary:
      "APIs and data layers built for clarity and change: typed contracts, sane boundaries, tested behavior.",
    layers: [
      {
        label: "Frameworks",
        note: "Server-side application structure",
        skills: ["ASP.NET", "Express.js", "Django", "Django REST"],
      },
      {
        label: "Data",
        note: "Persistence, auth and realtime",
        skills: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
      },
      {
        label: "API design",
        note: "Contracts between systems",
        skills: ["REST APIs"],
      },
    ],
  },
  {
    id: "platform",
    label: "Mobile & desktop",
    summary:
      "One engineer, many screens - cross-platform apps that share logic without sharing compromise.",
    layers: [
      {
        label: "Cross-platform",
        note: "One codebase, many screens",
        skills: ["React Native", "Expo"],
      },
      {
        label: "Desktop",
        note: "Native windows and packaging",
        skills: ["Electron", ".NET MAUI", "Avalonia", "Windows Forms"],
      },
      {
        label: "Language",
        note: "The shared foundation",
        skills: ["C#"],
      },
    ],
  },
  {
    id: "systems",
    label: "Systems & DevOps",
    summary:
      "The layer underneath: terminals, kernels, containers and pipelines that make shipping repeatable.",
    layers: [
      {
        label: "Languages",
        note: "From kernels to quick scripts",
        skills: ["C", "C#", "Rust", "Python", "Lua", "Java", "R"],
      },
      {
        label: "Environment",
        note: "Where the work actually happens",
        skills: ["Neovim", "Linux"],
      },
      {
        label: "Delivery",
        note: "Repeatable builds and deploys",
        skills: ["Docker", "Kubernetes", "GitHub Actions"],
      },
    ],
  },
  {
    id: "quality",
    label: "Testing & 3D",
    summary:
      "Confidence before release, and the occasional shader - because correctness and craft both matter.",
    layers: [
      {
        label: "Testing",
        note: "Confidence before release",
        skills: ["Jest", "Pytest", "Playwright", "Selenium", "xUnit"],
      },
      {
        label: "Graphics",
        note: "Shaders, scenes and assets",
        skills: ["Three.js", "WebGL", "Blender", "Unity"],
      },
    ],
  },
];
