import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black/30 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white shadow-[0_0_0_1px_rgba(255,255,255,.14),0_20px_60px_rgba(220,38,38,.35)] hover:brightness-110 active:brightness-95",
        secondary:
          "bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,.18)] hover:bg-white/15 active:bg-white/10",
        ghost:
          "bg-transparent text-white/90 hover:bg-white/10 hover:text-white",
        outline:
          "bg-transparent text-white shadow-[0_0_0_1px_rgba(255,255,255,.25)] hover:bg-white/10",
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-5",
        lg: "h-14 px-7 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    href?: string;
  };

export function Button({
  className,
  variant,
  size,
  href,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (href) {
    const linkProps = props as React.ComponentPropsWithoutRef<typeof Link>;

    // Avoid spreading an `href` prop from `linkProps` (TypeScript/Next build disallows duplicate href)
    const { href: _ignoredHref, ...restLinkProps } = linkProps as Record<string, unknown>;

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

