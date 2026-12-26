export type ProjectCategory = "oss" | "web" | "desktop" | "systems" | "mobile";

export type ProjectImage = {
  src: string;
  alt: string;
};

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
  images?: ProjectImage[];
};

export const projectCategories: {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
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
    demo: "https://ui.nitrobrain.dev",
    org: "NitroUI",
    featured: true,
    year: "2024 - now",
    images: [
      {
        src: "/projects/nitroui/overview.png",
        alt: "NitroUI landing page with the install command",
      },
      { src: "/projects/nitroui/docs.png", alt: "NitroUI component documentation" },
    ],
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
    demo: "https://nitro-os.github.io/",
    org: "Nitro-OS",
    featured: true,
    year: "2025 - now",
    images: [
      { src: "/projects/nitroostrohypr/img1.png", alt: "NitroOS with terminal" },
      { src: "/projects/nitroos/img2.png", alt: "NitroOS with multiple windows" },
      { src: "/projects/nitroos/img3.png", alt: "NitroOS apps menu" },
    ],
  },
  {
    slug: "nitrohypr",
    name: "NitroHypr",
    tagline: "The Nitro OS desktop.",
    description:
      "Hyprland desktop configuration for Nitro OS, bundling window rules, keybinds, theming and shell tooling into a ready-to-use Arch Linux setup.",
    category: "desktop",
    tech: ["Hyprland", "Shell", "Arch Linux", "Dotfiles"],
    href: "https://github.com/Nitro-OS/NitroHypr",
    org: "Nitro-OS",
    year: "2026 - now",
    images: [
      { src: "/projects/nitrohypr/img1.png", alt: "NitroHypr repository overview" },
      { src: "/projects/nitrohypr/img2.png", alt: "NitroHypr repository overview" },
      { src: "/projects/nitrohypr/img3.png", alt: "NitroHypr repository overview" },
    ],
  },
  {
    slug: "nitropkg",
    name: "NitroPkg",
    tagline: "The Nitro OS package manager.",
    description:
      "Rust-powered package manager for Nitro OS that installs, updates and removes packages through a fast, dependency-aware CLI.",
    category: "systems",
    tech: ["Rust", "CLI", "Arch Linux", "Package management"],
    href: "https://github.com/Nitro-OS/NitroPkg",
    org: "Nitro-OS",
    year: "2026 - now",
  },
  {
    slug: "nitrosddm",
    name: "NitroSDDM",
    tagline: "The Nitro OS login manager.",
    description:
      "Custom SDDM login theme for Nitro OS, built with QML so the sign-in screen matches the desktop's look and feel.",
    category: "desktop",
    tech: ["QML", "SDDM", "Linux", "Theming"],
    href: "https://github.com/Nitro-OS/NitroSDDM",
    org: "Nitro-OS",
    year: "2026 - now",
    images: [{ src: "/projects/nitrosddm/repository.png", alt: "NitroSDDM repository overview" }],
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
    images: [{ src: "/projects/nitrohttp/repository.png", alt: "NitroHttp repository overview" }],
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
    images: [
      { src: "/projects/nitrobrainlabs/dashboard.png", alt: "NitroBrain Labs GitHub organization" },
    ],
  },
  {
    slug: "nitrovim",
    name: "NitroVim",
    tagline: "Neovim, pre-configured for speed.",
    description:
      "A custom Neovim distribution focused on productivity, a modern development workflow and sane defaults that stay out of your way.",
    category: "oss",
    tech: ["Lua", "Neovim", "LuaJIT"],
    href: "https://github.com/NitroVim",
    demo: "https://nitrovim.github.io/",
    org: "NitroVim",
    year: "2024 - now",
    images: [{ src: "/projects/nitrovim/editor.png", alt: "NitroVim landing page" }],
  },
  {
    slug: "foldergen-nvim",
    name: "foldergen.nvim",
    tagline: "Turn tree-style text into real folders.",
    description:
      "Neovim plugin that generates nested folders and empty files from a tree-style structure pasted into a buffer, supporting tree characters and plain indentation.",
    category: "oss",
    tech: ["Lua", "Neovim", "CLI"],
    href: "https://github.com/NitroVim/foldergen.nvim",
    org: "NitroVim",
    year: "2025",
  },
  {
    slug: "voice-nvim",
    name: "voice.nvim",
    tagline: "Voice comments for your code.",
    description:
      "Neovim plugin that records and plays voice notes attached to specific lines, storing per-file audio in the project and marking annotated lines inline.",
    category: "oss",
    tech: ["Lua", "Neovim", "ffmpeg"],
    href: "https://github.com/NitroVim/voice.nvim",
    org: "NitroVim",
    year: "2026",
  },
  {
    slug: "nitroshell",
    name: "NitroShell",
    tagline: "A fast, sleek and modern terminal.",
    description:
      "Cross-platform terminal emulator built with C# and .NET, focused on speed, clean rendering and a comfortable keyboard-driven workflow.",
    category: "systems",
    tech: ["C#", ".NET", "Terminal", "Cross-platform"],
    href: "https://github.com/NitroBrain/NitroShell",
    org: "NitroBrain",
    year: "2025 - now",
  },
  {
    slug: "uzvim",
    name: "uzvim",
    tagline: "Vim and Neovim in Uzbek.",
    description:
      "Documentation and tooling that make Vim and Neovim accessible in Uzbek, including a guide site, syntax support and learning resources.",
    category: "oss",
    tech: ["TypeScript", "Vim", "Neovim", "Docs"],
    href: "https://github.com/uzvim",
    year: "2024 - now",
  },
];
