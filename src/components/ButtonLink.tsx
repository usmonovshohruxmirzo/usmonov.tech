import type React from "react";

type ButtonVariant = "primary" | "white" | "secondary";
type ButtonAppearance = "filled" | "outlined";
type ButtonSize = "sm" | "md" | "lg";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  external?: boolean;
  className?: string;
  "aria-label"?: string;
};

const base =
  "group/btn inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap font-medium tracking-tight ui-interactive ui-press ui-focus [&_svg]:h-4 [&_svg]:w-4 [&_svg]:shrink-0";

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 rounded-lg px-3 text-[13px]",
  md: "h-10 rounded-xl px-4 text-sm",
  lg: "h-12 rounded-xl px-5 text-[15px]",
};

const variants: Record<ButtonVariant, Record<ButtonAppearance, string>> = {
  primary: {
    filled:
      "border border-primary bg-primary text-primary-fg hover:border-primary-hi hover:bg-primary-hi focus-visible:ring-primary/40",
    outlined:
      "border border-line-strong bg-transparent text-fg hover:bg-overlay/[0.05] focus-visible:ring-overlay/25",
  },
  white: {
    filled:
      "border border-[var(--nb-raise-border)] bg-[rgb(from_var(--nb-raise)_r_g_b_/_var(--nb-raise-a))] text-fg hover:bg-overlay/[0.11] focus-visible:ring-overlay/25",
    outlined:
      "border border-line bg-transparent text-fg-soft hover:bg-overlay/[0.05] hover:text-fg focus-visible:ring-overlay/25",
  },
  secondary: {
    filled:
      "border border-line bg-surface text-fg-soft hover:bg-overlay/[0.06] hover:text-fg focus-visible:ring-overlay/25",
    outlined:
      "border border-line bg-transparent text-fg-muted hover:bg-overlay/[0.05] hover:text-fg focus-visible:ring-overlay/25",
  },
};

export function ButtonLink({
  href,
  children,
  variant = "white",
  appearance = "filled",
  size = "sm",
  external = false,
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${base} ${sizes[size]} ${variants[variant][appearance]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
