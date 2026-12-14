import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "@nitrobrain/ui/styles.css";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";
import Link from "next/link";
import { IconoirProvider } from "iconoir-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const themeScript = `(function(){try{var t=localStorage.getItem("nitro-ui-theme");var ok=["dark","white","nitro","brain","sakura","macaron","sky","dust","farcry","aurora","volcano","abyss","graphite","arctic","dusk"];if(t&&ok.indexOf(t)>-1){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://usmonov.tech"),
  title: {
    default: `${profile.name} - Full-Stack Software Engineer`,
    template: `%s - ${profile.name}`,
  },
  description:
    "Portfolio of Shohruhmirzo Usmonov, a full-stack software engineer building web, mobile, desktop and systems software. Maintainer of NitroBrain, NitroUI, NitroVim and NitroOS.",
  keywords: [
    "Shohruhmirzo Usmonov",
    "software engineer",
    "full-stack engineer",
    "NitroBrain",
    "NitroUI",
    "React",
    "TypeScript",
    "C#",
    "Uzbekistan developer",
  ],
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.website,
    siteName: `${profile.name} - Portfolio`,
    title: `${profile.name} - Full-Stack Software Engineer`,
    description:
      "Polyglot engineer crafting web, mobile, desktop and systems software. Maintainer of NitroBrain, NitroUI, NitroVim and NitroOS.",
    images: [{ url: profile.avatar, width: 460, height: 460, alt: profile.name }],
  },
  twitter: {
    card: "summary",
    creator: "@usmonov_dev",
    title: `${profile.name} - Full-Stack Software Engineer`,
    description:
      "Polyglot engineer crafting web, mobile, desktop and systems software.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-corners="apple"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${geistSans.variable} flex min-h-dvh flex-col`}>
        <IconoirProvider iconProps={{ strokeWidth: 1.5 }}>
          <Link
            className="fixed left-4 -top-20 z-[200] rounded-[10px] bg-foreground px-4 py-2.5 text-[13px] font-semibold text-canvas transition-[top] duration-200 focus:top-3"
            href="#main"
          >
            Skip to content
          </Link>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </IconoirProvider>
      </body>
    </html>
  );
}
