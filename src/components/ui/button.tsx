import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-60 cursor-pointer";

const variants = {
  primary:
    "bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 text-slate-950 shadow-gold hover:-translate-y-0.5 hover:from-gold-300 hover:to-amber-400 hover:shadow-[0_16px_36px_-6px_rgba(245,158,11,0.55)]",
  gold:
    "bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 text-slate-950 shadow-gold hover:-translate-y-0.5 hover:from-gold-300 hover:to-amber-400 hover:shadow-[0_16px_36px_-6px_rgba(245,158,11,0.55)]",
  royal:
    "bg-gradient-to-r from-brand-600 via-blue-600 to-blue-700 text-white shadow-glow hover:-translate-y-0.5 hover:from-brand-500 hover:to-blue-600",
  secondary:
    "border border-slate-200 bg-white text-navy-900 shadow-soft hover:-translate-y-0.5 hover:border-gold-400 hover:text-navy-950",
  dark:
    "bg-navy-900 text-white border border-white/10 hover:-translate-y-0.5 hover:bg-navy-800",
  ghost:
    "text-slate-600 hover:bg-slate-100 hover:text-navy-950",
  outlineLight:
    "border border-white/30 bg-white/5 backdrop-blur-sm text-white hover:-translate-y-0.5 hover:border-gold-400/80 hover:bg-white/15 hover:text-white",
} as const;

const sizes = {
  xs: "h-8 px-3 text-xs",
  sm: "h-9 px-4.5 text-xs sm:text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-7 text-sm sm:text-base",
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
