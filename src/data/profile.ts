export const profile = {
  name: "Shohruhmirzo Usmonov",
  shortName: "Shohruhmirzo",
  initials: "SU",
  handle: "usmonovshohruxmirzo",
  role: "Full-Stack Software Engineer",
  headline: "I build software that runs everywhere.",
  tagline:
    "Polyglot engineer crafting web, mobile, desktop and systems software. Maintainer of NitroBrain, NitroUI, NitroVim and NitroOS.",
  location: "Navoiy, Uzbekistan",
  timezone: "GMT+5",
  email: "usmonovshohruxmirzo@gmail.com",
  website: "https://usmonov.dev",
  avatar: "https://avatars.githubusercontent.com/u/94287375?v=4",
  github: "https://github.com/usmonovshohruxmirzo",
  linkedin: "https://www.linkedin.com/in/usmonovshohruxmirzo",
  twitter: "https://x.com/usmonov_dev",
  telegram: "https://t.me/usmonov_dev",
  youtube: "https://youtube.com/@usmonovdev",
  leetcode: "https://leetcode.com/u/usmonovshohruxmirzo",
  gitlab: "https://gitlab.com/usmonovshohruxmirzo",
  available: true,
  bio: [
    "I'm Shohruhmirzo - a full-stack software engineer from Navoiy, Uzbekistan. I care about the whole stack: from the pixel a user taps, to the API that answers it, to the kernel that schedules it.",
    "My journey started in 2021 as a front-end engineer at IT PARK Uzbekistan, and grew through product teams at EPAM Systems and USOFT before I went all-in on open source. Today I maintain NitroBrain and a family of developer tools - NitroUI, NitroVim, NitroOS, NitroShell and NitroBrainLabs.",
    "I work across TypeScript, C#, Python, Lua and Rust, and I enjoy the unglamorous parts of engineering: clean architecture, tests that mean something, and tooling that removes friction for other developers.",
  ],
} as const;

export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export const navigation: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "4+", label: "Years shipping software", hint: "since 2021" },
  { value: "58", label: "Public repositories", hint: "and counting" },
  { value: "9", label: "Open-source orgs", hint: "founded & maintained" },
  { value: "10+", label: "Languages in the toolbox", hint: "polyglot by choice" },
] as const;

export type ProjectCategory =
  | "oss"
  | "web"
  | "desktop"
  | "systems"
  | "mobile";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  href: string;
  demo?: string;
  org?: string;
  featured?: boolean;
  year: string;
};

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "oss", label: "Open source" },
  { id: "web", label: "Web" },
  { id: "desktop", label: "Desktop" },
  { id: "systems", label: "Systems" },
  { id: "mobile", label: "Mobile" },
];

export const projects: Project[] = [
  {
    slug: "nitroui",
    name: "NitroUI",
    tagline: "A design system for people who ship.",
    description:
      "Modern React component library with 50+ typed components, 15 themes and squircle geometry. Built with TypeScript and Tailwind CSS, published on npm as @nitrobrain/ui.",
    category: "oss",
    tech: ["React", "TypeScript", "Tailwind CSS", "Design systems"],
    href: "https://github.com/NitroUI",
    demo: "https://nitroui.nitrobrain.dev",
    org: "NitroUI",
    featured: true,
    year: "2024 - now",
  },
  {
    slug: "nitrohttp",
    name: "NitroHTTP",
    tagline: "A lightweight API testing tool.",
    description:
      "Fast HTTP client for making requests and exploring web APIs, with collections, environments and a focused interface for everyday backend work.",
    category: "desktop",
    tech: ["C#", ".NET", "HTTP", "Networking"],
    href: "https://github.com/NitroBrain/NitroHttp",
    org: "NitroBrain",
    featured: true,
    year: "2024 - now",
  },
  {
    slug: "nitroos",
    name: "NitroOS",
    tagline: "An operating system with opinions.",
    description:
      "Arch Linux-based OS with a customized Hyprland desktop, developer tooling, installer scripts and a focus on a fast out-of-the-box workflow.",
    category: "systems",
    tech: ["Arch Linux", "Hyprland", "Lua", "Bash", "Rust"],
    href: "https://github.com/Nitro-OS",
    org: "Nitro-OS",
    featured: true,
    year: "2025 - now",
  },
  {
    slug: "nitrovim",
    name: "NitroVim",
    tagline: "Neovim, pre-configured for speed.",
    description:
      "A custom Neovim distribution focused on productivity, a modern development workflow and sane defaults that stay out of your way.",
    category: "oss",
    tech: ["Lua", "Neovim"],
    href: "https://github.com/NitroVim",
    org: "NitroVim",
    year: "2024 - now",
  },
  {
    slug: "nitrobrainlabs",
    name: "NitroBrain Labs",
    tagline: "A learning platform for engineers.",
    description:
      "LMS for learning multiple technologies through documentation, NitroCode tasks and quizzes, with a cleaner and faster learning experience.",
    category: "web",
    tech: ["Next.js", "TypeScript", "LMS", "Education"],
    href: "https://github.com/NitroBrainLabs",
    org: "NitroBrainLabs",
    year: "2025 - now",
  },
  {
    slug: "uzzcss",
    name: "uzzcss",
    tagline: "Your CSS, in Uzbek.",
    description:
      "A CSS preprocessor that lets developers write styles using Uzbek keywords. Includes a compiler, documentation site and a VS Code syntax extension with 4k+ installs.",
    category: "oss",
    tech: ["JavaScript", "Compilers", "CSS", "VS Code"],
    href: "https://github.com/usmonovshohruxmirzo/uzzcss",
    demo: "https://usmonovshohruxmirzo.github.io/uzzcss/",
    year: "2024",
  },
  {
    slug: "x86-kernel",
    name: "x86 Kernel",
    tagline: "A small kernel, written from scratch.",
    description:
      "A simple x86 kernel exploring bootloaders, memory, interrupts and the fundamentals of system programming in C and assembly.",
    category: "systems",
    tech: ["C", "Assembly", "Systems programming"],
    href: "https://github.com/usmonovshohruxmirzo/x86-kernel",
    year: "2025",
  },
  {
    slug: "smart-learning-platform",
    name: "Smart Learning Platform",
    tagline: "Full-stack learning, end to end.",
    description:
      "Learning platform with a Vue 3 front end and Django REST Framework backend - courses, lessons and progress tracking.",
    category: "web",
    tech: ["Vue 3", "Django", "Django REST", "TypeScript"],
    href: "https://github.com/usmonovshohruxmirzo/smart-learning-platform",
    demo: "https://smart-learning-platform.vercel.app",
    year: "2024",
  },
  {
    slug: "instant-color-palette",
    name: "Instant Color Palette",
    tagline: "Point your camera, get a palette.",
    description:
      "Mobile app that turns your surroundings into beautiful color palettes in real time, built with React Native and Expo.",
    category: "mobile",
    tech: ["React Native", "Expo", "TypeScript", "iOS & Android"],
    href: "https://github.com/usmonovshohruxmirzo/instant-color-palette-app",
    year: "2025",
  },
];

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

export const principles = [
  {
    title: "Boring where it matters",
    body: "Predictable architecture, explicit data flow and tests around the risky parts. Excitement belongs in the product, not the deploy.",
  },
  {
    title: "Tooling is a product",
    body: "Every internal tool has users. I treat developer experience - setup, feedback loops, error messages - as a feature to design.",
  },
  {
    title: "Learn by building",
    body: "A kernel, an OS, a CSS preprocessor in Uzbek. Side projects are how I test ideas that eventually improve the work I ship.",
  },
];

export const openSource = [
  {
    id: "nitroui",
    title: "NitroUI",
    description:
      "React component library with 15 themes, squircle geometry and fully typed APIs - the design system this site is built with.",
    timestamp: "2024 - now",
  },
  {
    id: "nitrovim",
    title: "NitroVim & dotfiles",
    description:
      "Neovim distribution and a personal dotfiles setup tuned for a fast, keyboard-driven workflow.",
    timestamp: "2023 - now",
  },
  {
    id: "nitroos",
    title: "NitroOS",
    description:
      "Arch-based operating system with a customized Hyprland desktop and developer-first defaults.",
    timestamp: "2025 - now",
  },
  {
    id: "uzvim",
    title: "uzvim & uzzcss",
    description:
      "Open-source tools that make Vim and CSS accessible in Uzbek - documentation, syntax and a compiler.",
    timestamp: "2024 - now",
  },
];

export const faqs = [
  {
    id: "remote",
    header: "Are you open to remote work?",
    content:
      "Yes. I'm based in Navoiy, Uzbekistan (GMT+5) and have worked remotely with teams across time zones since 2024. I'm comfortable with async communication and overlapping hours.",
  },
  {
    id: "stack",
    header: "What does your ideal stack look like?",
    content:
      "TypeScript end to end when the product allows it - Next.js or React on the front, a typed API behind it. For desktop or systems work I reach for C#, Rust or C. I optimize for the team's ability to change the code later.",
  },
  {
    id: "freelance",
    header: "Do you take freelance or contract projects?",
    content:
      "I take on a small number of focused engagements - product builds, design systems and developer tooling. Send a short description of what you're building and I'll tell you honestly whether I'm the right fit.",
  },
  {
    id: "oss",
    header: "Can I contribute to NitroBrain projects?",
    content:
      "Please do. Most repositories are public and issues are open. If you're unsure where to start, open a discussion or send me a message - I'm happy to point you at a good first issue.",
  },
];

export const socials = [
  { id: "github", label: "GitHub", href: profile.github, handle: "@usmonovshohruxmirzo" },
  { id: "linkedin", label: "LinkedIn", href: profile.linkedin, handle: "in/usmonovshohruxmirzo" },
  { id: "telegram", label: "Telegram", href: profile.telegram, handle: "@usmonov_dev" },
  { id: "twitter", label: "X / Twitter", href: profile.twitter, handle: "@usmonov_dev" },
  { id: "youtube", label: "YouTube", href: profile.youtube, handle: "@usmonovdev" },
  { id: "leetcode", label: "LeetCode", href: profile.leetcode, handle: "usmonovshohruxmirzo" },
] as const;
