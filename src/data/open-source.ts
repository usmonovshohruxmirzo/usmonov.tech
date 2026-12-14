export type OpenSourceItem = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
};

export const openSource: OpenSourceItem[] = [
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
    title: "uzvim & uzcss",
    description:
      "Open-source tools that make Vim and CSS accessible in Uzbek - documentation, syntax and a compiler.",
    timestamp: "2024 - now",
  },
];
