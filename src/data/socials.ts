import { profile } from "./profile";

export type Social = {
  id: string;
  label: string;
  href: string;
  handle: string;
};

export const socials: Social[] = [
  { id: "github", label: "GitHub", href: profile.github, handle: "@usmonovshohruxmirzo" },
  { id: "linkedin", label: "LinkedIn", href: profile.linkedin, handle: "in/usmonovshohruxmirzo" },
  { id: "telegram", label: "Telegram", href: profile.telegram, handle: "@usmonov_dev" },
  { id: "twitter", label: "X / Twitter", href: profile.twitter, handle: "@usmonov_dev" },
  { id: "youtube", label: "YouTube", href: profile.youtube, handle: "@usmonovdev" },
  { id: "leetcode", label: "LeetCode", href: profile.leetcode, handle: "usmonovshohruxmirzo" },
];
