import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type BadgeTone = "brand" | "neutral" | "dark" | "gold";

const tones: Record<BadgeTone, string> = {
  brand: "border-blue-200 bg-blue-50/80 text-brand-700",
  gold: "border-gold-400/40 bg-gold-400/10 text-gold-700",
  neutral: "border-slate-200 bg-white text-slate-700",
  dark: "border-white/15 bg-white/5 text-gold-300 backdrop-blur",
};

const dots: Record<BadgeTone, string> = {
  brand: "bg-brand-500",
  gold: "bg-gold-500",
  neutral: "bg-slate-400",
  dark: "bg-gold-400",
};

type BadgeProps = ComponentProps<"span"> & {
  tone?: BadgeTone;
  dot?: boolean;
  children: ReactNode;
};

export function Badge({
  className,
  tone = "brand",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]",
        tones[tone],
        className,
      )}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className={cn("size-1.5 rounded-full", dots[tone])}
        />
      ) : null}
      {children}
    </span>
  );
}
