import { Info } from "lucide-react";

import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { sampleProjects } from "@/config/company";

export function WorkSection() {
  return (
    <Section id="work" className="bg-gradient-to-b from-white via-ink-50/30 to-white scroll-mt-24">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-12">
          <SectionHeading
            align="left"
            eyebrow="Portfolio preview"
            title={
              <>
                A look at the kind of work{" "}
                <span className="text-gradient">we design and build.</span>
              </>
            }
            description="Interfaces, systems and apps shaped around real operational problems."
            className="max-w-2xl"
          />

          <p className="max-w-56 text-sm leading-relaxed text-ink-400 md:text-right">
            Client case studies are published as projects are approved for
            sharing.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sampleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-dashed border-ink-200 bg-ink-50/70 px-6 py-5 text-sm leading-relaxed text-ink-500">
          <Info
            className="mt-0.5 size-4 shrink-0 text-brand-500"
            aria-hidden="true"
          />
          <p>
            <span className="font-medium text-ink-800">
              Demonstration projects.
            </span>{" "}
            The cards above are sample concepts created to illustrate our design
            and engineering approach. They are not client engagements.
          </p>
        </div>
      </Container>
    </Section>
  );
}
