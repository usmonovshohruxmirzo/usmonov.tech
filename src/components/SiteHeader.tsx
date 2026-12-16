"use client";

import { BottomNavbar, Button, Navbar, ThemeToggle } from "@nitrobrain/ui";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { navigation } from "@/data/navigation";
import Link from "next/link";
import { ArrowUpRight, Folder, Home, Linkedin, Mail, User } from "iconoir-react";

const mobileNavigation = [
  { id: "home", label: "Home", icon: <Home aria-hidden="true" /> },
  { id: "about", label: "About", icon: <User aria-hidden="true" /> },
  { id: "projects", label: "Projects", icon: <Folder aria-hidden="true" /> },
  {
    id: "experience",
    label: "Experience",
    icon: <Linkedin aria-hidden="true" />,
  },
  { id: "contact", label: "Contact", icon: <Mail aria-hidden="true" /> },
];

function activeIdFor(pathname: string) {
  if (!pathname || pathname === "/") {
    return "home";
  }

  const segment = pathname.split("/").find(Boolean);
  return navigation.some((item) => item.id === segment) ? segment : "home";
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const activeItemId = activeIdFor(pathname ?? "/");

  function handleNavigationClick(event: MouseEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const anchor = event.target.closest("a");
    const item = navigation.find(
      (navigationItem) => navigationItem.href === anchor?.getAttribute("href"),
    );

    if (!item) {
      return;
    }

    event.preventDefault();
    router.push(item.href);
  }

  return (
    <>
      <header className="site-header sticky top-0 z-[100] px-[var(--gutter)] pt-[14px]">
        <div className="mx-auto w-full max-w-shell" onClickCapture={handleNavigationClick}>
          <Navbar
            className="site-navbar"
            items={navigation}
            activeItemId={activeItemId}
            showMobileToggle={false}
            ariaLabel="Main navigation"
            logo={
              <Link
                href="/"
                className="whitespace-nowrap text-[15px] font-semibold -tracking-[0.02em] text-foreground"
              >
                usmonov.tech
              </Link>
            }
            endSlot={
              <div className="flex items-center gap-2">
                <ThemeToggle size="md" themes={["white", "dark"]} className="hidden md:block" />
                <Button
                  size="md"
                  className="hidden whitespace-nowrap sm:inline-flex"
                  onClick={() => router.push("/contact")}
                >
                  Let&apos;s talk
                  <ArrowUpRight fontSize={12} aria-hidden="true" />
                </Button>
              </div>
            }
          />
        </div>
      </header>
      <BottomNavbar
        items={mobileNavigation}
        value={activeItemId}
        onItemClick={(item) => router.push(`/${item.id === "home" ? "" : item.id}`)}
        ariaLabel="Mobile navigation"
        className="md:hidden"
      />

      <div className="md:hidden fixed top-5 right-5 z-40">
        <ThemeToggle size="md" themes={["white", "dark"]} />
      </div>
    </>
  );
}
