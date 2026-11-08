import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 ease-out-soft disabled:pointer-events-none disabled:opacity-60";

const variants = {
  primary:
    "bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 bg-[length:200%_100%] text-white shadow-glow hover:-translate-y-0.5 hover:bg-[position:100%_0]",
  secondary:
    "border border-ink-200 bg-white text-ink-900 shadow-soft hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700",
  dark: "bg-ink-950 text-white hover:-translate-y-0.5 hover:bg-ink-800",
  ghost: "text-ink-600 hover:bg-ink-100 hover:text-ink-950",
  outlineLight:
    "border border-white/25 text-white hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10",
} as const;

const sizes = {
  sm: "h-9 px-4 text-sm",
  xs: "h-8 px-3 text-xs",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-base",
} as const;

type BaseProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = BaseProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<ComponentProps<typeof Link>, "className" | "children">;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    return (
      <Link className={classes} {...props}>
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
