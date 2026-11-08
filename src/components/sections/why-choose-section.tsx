import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { advantages } from "@/config/company";

export function WhyChooseSection() {
  return (
    <Section id="why-us" className="border-y border-ink-100 bg-gradient-to-b from-brand-50/40 via-ink-50/60 to-white scroll-mt-24">
      <Container>
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              align="left"
              eyebrow="Why Smarters"
              title={
                <>
                  A partner that cares about{" "}
                  <span className="text-gradient">the result.</span>
                </>
              }
              description="Design, engineering and support sit under one roof, so nothing gets lost between teams and your system works in the real world, not just in a demo."
            />

            <div className="mt-6 rounded-xl border border-ink-100 bg-white p-5 shadow-soft">
              <p className="text-sm leading-relaxed text-ink-500">
                We don&apos;t just deliver technology. We become your long-term partner,
                understanding your business goals and building solutions that grow
                with you.
              </p>
            </div>

            <Button
              href="#contact"
              variant="primary"
              className="mt-6 group"
            >
              Talk to our team
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Button>
          </div>

          <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {advantages.map((advantage) => {
              const Icon = advantage.icon;

              return (
                <li key={advantage.title} className="group">
                  <span className="grid size-11 place-items-center rounded-xl border border-brand-100 bg-white text-brand-600 shadow-soft transition-all duration-300 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-glow">
                    <Icon
                      className="size-5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </span>

                  <h3 className="mt-4 text-base font-semibold text-ink-900 group-hover:text-brand-700 transition-colors duration-300">
                    {advantage.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-500">
                    {advantage.description.replace(/`/g, "&#39;")}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
