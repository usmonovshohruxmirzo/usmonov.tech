"use client";

import { Button } from "@nitrobrain/ui";
import { useRouter } from "next/navigation";

type ButtonComponentProps = React.ComponentProps<typeof Button>;

type ActionLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonComponentProps["variant"];
  appearance?: ButtonComponentProps["appearance"];
  size?: ButtonComponentProps["size"];
  fullWidth?: boolean;
  className?: string;
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  appearance,
  size = "md",
  fullWidth,
  className,
}: ActionLinkProps) {
  const router = useRouter();

  return (
    <Button
      variant={variant}
      appearance={appearance}
      size={size}
      fullWidth={fullWidth}
      className={className}
      onClick={() => router.push(href)}
    >
      {children}
    </Button>
  );
}
