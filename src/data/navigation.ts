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
