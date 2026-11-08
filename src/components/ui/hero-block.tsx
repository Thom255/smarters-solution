import type { ReactNode } from "react";

import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type HeroBlockProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  children?: ReactNode;
};

export function HeroBlock({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  children,
}: HeroBlockProps) {
  const isDark = tone === "dark";

  return (
    <Section
      spacing="compact"
      className={cn(
        isDark
          ? "border-t border-white/5 bg-ink-950"
          : "border-b border-ink-100 bg-ink-50/60",
      )}
    >
      <Container>
        <div className="mx-auto max-w-6xl lg:max-w-none">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            align={align}
            tone={tone}
          />

          {children && (
            <div className="mt-6 grid gap-6 lg:grid-cols-5">
              <div
                className={cn(
                  isDark ? "lg:col-span-2" : "lg:col-span-2",
                )}
              >
                {children}
              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
