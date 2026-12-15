export type OpenSourceItem = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  href: string;
};

export const openSource: OpenSourceItem[] = [
  {
    id: "nitroui",
    title: "NitroUI",
    description:
      "React component library with 15 themes, squircle geometry and fully typed APIs - the design system this site is built with.",
    timestamp: "2024 - now",
    href: "https://github.com/NitroUI",
  },
  {
    id: "nitrovim",
    title: "NitroVim & dotfiles",
    description:
      "Neovim distribution and a personal dotfiles setup tuned for a fast, keyboard-driven workflow.",
    timestamp: "2023 - now",
    href: "https://github.com/NitroVim",
  },
  {
    id: "nitroos",
    title: "NitroOS",
    description:
      "Arch-based operating system with a customized Hyprland desktop and developer-first defaults.",
    timestamp: "2025 - now",
    href: "https://github.com/Nitro-OS",
  },
  {
    id: "uzvim",
    title: "uzvim",
    description:
      "Open-source tooling that makes Vim and Neovim accessible in Uzbek - documentation, syntax and learning resources.",
    timestamp: "2024 - now",
    href: "https://github.com/uzvim",
  },
];
