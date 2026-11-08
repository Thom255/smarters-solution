import { Check } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

const commitments = [
  "Direct access to the people building your system",
  "Documented, maintainable code that you own",
  "Design and engineering handled by one team",
  "Support after launch, not only on delivery day",
];

const approach = ["Design-led", "Engineering-first", "Support-minded"];

export function AboutSection() {
  return (
    <Section id="about" className="border-y border-ink-100 bg-ink-50/80 scroll-mt-24">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About us"
              title={
                <>
                  A technology company focused on{" "}
                  <span className="text-gradient">practical solutions.</span>
                </>
              }
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-500">
              <p>
            Smarters Solution, a technology division of Smarters Company Limited, builds innovative digital products for businesses, institutions, and entrepreneurs.

We develop professional websites, mobile applications, custom software, and management systems that simplify operations, save time, and support business growth.

We turn ideas into smart digital solutions.
              </p>
              <p>
                We start with how your organisation actually works, then design
                technology that fits. The goal is simple: systems people can use,
                that save time, and that keep working as you grow.
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-ink-100 bg-white p-5 shadow-soft sm:p-6">
              <ul className="grid gap-3 sm:gap-4 sm:grid-cols-2">
                {commitments.map((commitment) => (
                  <li
                    key={commitment}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-700"
                  >
                    <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-600">
                      <Check className="size-2.5" aria-hidden="true" />
                    </span>
                    {commitment}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950 p-8 text-white shadow-card sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-invert opacity-30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-brand-600/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 bottom-0 size-40 rounded-full bg-accent-500/20 blur-3xl"
            />

            <div className="relative">
              <Logo tone="dark" className="text-center sm:text-left" />

              <blockquote className="mt-8 text-center sm:text-left">
                <p className="font-display text-xl leading-relaxed tracking-[-0.01em] text-white sm:text-2xl">
                  &ldquo;Technology should remove friction, not add it.&rdquo;
                </p>
                <footer className="mt-4 text-sm text-ink-400">
                  Our approach at Smarter Solution
                </footer>
              </blockquote>

              <ul className="mt-8 flex flex-wrap justify-center gap-2 border-t border-white/10 pt-6 sm:justify-start">
                {approach.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-300 transition-colors hover:border-brand-400 hover:bg-brand-500/20 hover:text-brand-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
