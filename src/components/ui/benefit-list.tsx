import type { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { label: string; description?: string };

type BenefitListProps = {
  icon?: LucideIcon | "check";
  title?: string;
  items: Item[];
  variant?: "checklist" | "feature";
};

export function BenefitList({
  title,
  items,
  variant = "checklist",
}: BenefitListProps) {
  return (
    <div className="rounded-2xl border border-ink-100 bg-white px-6 py-6 shadow-soft">
      {title && (
        <div className="flex items-center justify-between border-b border-ink-100 pb-4">
          <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-800">
            {title}
          </h4>
          <span className="grid size-7 place-items-center rounded-lg bg-brand-50 text-brand-600">
            <Check className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
          </span>
        </div>
      )}

      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li
            key={item.label}
            className={cn(
              "flex gap-3 text-sm text-ink-600",
              variant === "feature" ? "items-start" : "items-start",
            )}
          >
            <span className="mt-0.5 grid shrink-0 place-items-center rounded-md bg-brand-50 text-brand-600">
              <Check className="size-3.5" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span>
              {variant === "feature" ? (
                <span className="font-medium text-ink-800">{item.label}</span>
              ) : (
                item.label
              )}
              {item.description && (
                <span className="block text-ink-500">{item.description}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
