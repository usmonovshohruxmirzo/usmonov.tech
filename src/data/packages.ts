export type RegistryPackage = {
  name: string;
  description: string;
  href: string;
};

export type PackageRegistry = {
  id: string;
  registry: string;
  handle: string;
  profileHref: string;
  packages: RegistryPackage[];
};

/**
 * Profiles are the source of truth. Package lists were read from each registry
 * on 2026-12-15; update them when something new is published.
 */
export const packageRegistries: PackageRegistry[] = [
  {
    id: "npm-nitrobrain",
    registry: "npm",
    handle: "nitrobrain_dev",
    profileHref: "https://www.npmjs.com/~nitrobrain_dev",
    packages: [
      {
        name: "@nitrobrain/ui",
        description: "Modern minimal React UI component library.",
        href: "https://www.npmjs.com/package/@nitrobrain/ui",
      },
    ],
  },
  {
    id: "npm-personal",
    registry: "npm",
    handle: "usmonov_shoxruxmirzo",
    profileHref: "https://www.npmjs.com/~usmonov_shoxruxmirzo",
    packages: [
      {
        name: "@webbro-software/voice-js",
        description: "Web Speech API wrapper for the browser.",
        href: "https://www.npmjs.com/package/@webbro-software/voice-js",
      },
      {
        name: "@webbro-software/auraterm",
        description: "A simple, fun and minimal terminal text styling library.",
        href: "https://www.npmjs.com/package/@webbro-software/auraterm",
      },
      {
        name: "@webbro-software/styled-console",
        description: "Styled messages in the browser console.",
        href: "https://www.npmjs.com/package/@webbro-software/styled-console",
      },
    ],
  },
  {
    id: "nuget",
    registry: "NuGet",
    handle: "nitrobrain",
    profileHref: "https://www.nuget.org/profiles/nitrobrain",
    packages: [
      {
        name: "NitroHttp",
        description: "A blazing-fast HTTP testing tool for the terminal.",
        href: "https://www.nuget.org/packages/NitroHttp",
      },
    ],
  },
  {
    id: "pypi",
    registry: "PyPI",
    handle: "usmonovdev",
    profileHref: "https://pypi.org/user/usmonovdev/",
    packages: [
      {
        name: "easy-speak",
        description: "Text-to-speech conversion for Python applications.",
        href: "https://pypi.org/project/easy-speak/",
      },
      {
        name: "styled-print",
        description: "Terminal text styling for color, background and formatting.",
        href: "https://pypi.org/project/styled-print/",
      },
      {
        name: "pencil-art",
        description: "Pencil art generator from images.",
        href: "https://pypi.org/project/pencil-art/",
      },
      {
        name: "simple-translate",
        description: "Multi-language translator.",
        href: "https://pypi.org/project/simple-translate/",
      },
      {
        name: "gcd-calculator",
        description: "Greatest common divisor calculator.",
        href: "https://pypi.org/project/gcd-calculator/",
      },
    ],
  },
];

export const totalPackages = packageRegistries.reduce(
  (total, registry) => total + registry.packages.length,
  0,
);
