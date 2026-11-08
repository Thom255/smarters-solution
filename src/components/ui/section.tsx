import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type SectionProps = ComponentProps<"section"> & {
  spacing?: "default" | "compact" | "none";
};

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  default: "py-20 sm:py-24 lg:py-28",
  compact: "py-14 sm:py-16",
  none: "",
};

export function Section({
  className,
  spacing = "default",
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("relative", spacingClasses[spacing], className)}
      {...props}
    />
  );
}
