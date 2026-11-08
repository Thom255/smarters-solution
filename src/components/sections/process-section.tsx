import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/config/company";

export function ProcessSection() {
  return (
    <Section
      id="process"
      className="overflow-hidden border-y border-white/5 bg-gradient-to-b from-ink-950 via-ink-900 to-ink-950 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-invert opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 size-[24rem] rounded-full bg-accent-500/15 blur-[120px]"
      />

      <Container className="relative">
        <SectionHeading
          tone="dark"
          eyebrow="How we work"
          title={
            <>
              A clear process, from first conversation to{" "}
              <span className="text-gradient-light">launch.</span>
            </>
          }
          description="No black boxes. You always know what is being built, why it matters and what happens next."
          className="max-w-2xl"
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.step}
                className="group relative flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.07] hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold tracking-[0.2em] text-brand-300">
                    {step.step}
                  </span>
                  <span className="relative grid size-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-accent-300 transition-all duration-300 group-hover:border-accent-400 group-hover:bg-accent-500/20">
                    <Icon
                      className="size-5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white group-hover:text-brand-200 transition-colors duration-300">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-ink-400">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
