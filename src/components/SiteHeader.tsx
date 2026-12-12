"use client";

import {
  BottomNavbar,
  Button,
  Navbar,
  ThemeToggle,
} from "@nitrobrain/ui";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  FolderKanban,
  House,
  Mail,
  UserRound,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { navigation } from "@/data/profile";
import Link from "next/link";

const mobileNavigation = [
  { id: "home", label: "Home", icon: <House aria-hidden="true" /> },
  { id: "about", label: "About", icon: <UserRound aria-hidden="true" /> },
  { id: "projects", label: "Projects", icon: <FolderKanban aria-hidden="true" /> },
  {
    id: "experience",
    label: "Experience",
    icon: <BriefcaseBusiness aria-hidden="true" />,
  },
  { id: "contact", label: "Contact", icon: <Mail aria-hidden="true" /> },
];

function activeIdFor(pathname: string) {
  if (!pathname || pathname === "/") return "home";
  const segment = pathname.split("/").find(Boolean);
  return navigation.some((item) => item.id === segment) ? segment : "home";
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const activeItemId = activeIdFor(pathname ?? "/");

  function handleNavigationClick(event: MouseEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element)) return;

    const anchor = event.target.closest("a");
    const item = navigation.find(
      (navigationItem) => navigationItem.href === anchor?.getAttribute("href"),
    );

    if (!item) return;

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
              <Link href="/" className="whitespace-nowrap text-[15px] font-semibold -tracking-[0.02em] text-foreground">
                usmonov.dev
              </Link>
            }
            endSlot={
              <div className="flex items-center gap-2">
                <ThemeToggle size="md" themes={["white", "dark"]} className="hidden md:block" />
                <Button size="md" className="hidden whitespace-nowrap sm:inline-flex" onClick={() => router.push("/contact")}>
                  Let&apos;s talk
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Button>
              </div>
            }
          />
        </div>
      </header>
      <footer className="site-footer fixed inset-x-0 bottom-0 z-[100] flex items-center  gap-2 px-[var(--gutter)]">
        <BottomNavbar
          items={mobileNavigation}
          value={activeItemId}
          onItemClick={(item) =>
            router.push(`/${item.id === "home" ? "" : item.id}`)
          }
          ariaLabel="Mobile navigation"
          fixed={false}
          showLabels={false}
          className="site-bottom-navbar min-w-0 flex-1 !w-full !px-0"
        />

        <div className="shrink-0">
          <ThemeToggle size="lg" themes={["white", "dark"]} />
        </div>
      </footer>
    </>
  );
}
