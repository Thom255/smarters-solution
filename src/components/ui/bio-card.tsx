import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BioCardProps = {
  eyebrow?: string;
  heading: ReactNode;
  className?: string;
  children?: ReactNode;
  footer?: ReactNode;
};

/**
 * A wide, left-aligned content panel with an eyebrow, heading, body and
 * optional footer. Useful for service explanations and project descriptions.
 */
export function BioCard({
  eyebrow,
  heading,
  className,
  children,
  footer,
}: BioCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-ink-100 bg-white p-7 sm:p-9 shadow-soft",
        className,
      )}
    >
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
          {eyebrow}
        </p>
      )}

      <div className="mt-4">
        <h3
          className={cn(
            "text-2xl leading-[1.15] tracking-[-0.02em] sm:text-3xl",
          )}
        >
          {heading}
        </h3>
      </div>

      {children && <div className="mt-5 text-base leading-relaxed text-ink-500">{children}</div>}

      {footer && (
        <div className="mt-7 border-t border-ink-100 pt-6 text-sm leading-relaxed text-ink-400">
          {footer}
        </div>
      )}
    </div>
  );
}
