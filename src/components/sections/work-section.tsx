import Link from "next/link";
import { ArrowRight, Building, Sparkles, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/ui/project-card";
import { Section } from "@/components/ui/section";
import { sampleProjects } from "@/config/company";

const trustedClients = [
  { name: "NMB Bank", sub: "Financial Institution" },
  { name: "CRDB Bank", sub: "Commercial Bank" },
  { name: "Tigo Tanzania", sub: "Telecommunications" },
  { name: "Tanzania Ports Authority", sub: "Public Enterprise" },
  { name: "Vodacom Tanzania", sub: "Digital Ecosystems" },
];

export function WorkSection() {
  return (
    <Section id="work" className="bg-slate-50/70 py-20 scroll-mt-24 sm:py-28">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-gold-700">
              <Sparkles className="size-3 text-gold-600" />
              <span>Our Work</span>
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
              Featured Projects <br className="hidden sm:inline" />
              <span className="text-gradient">&amp; Practical Systems</span>
            </h2>

            <p className="mt-3 max-w-xl text-base text-slate-600 sm:text-lg">
              Explore some of our recent digital products, enterprise platforms, and
              mission-critical software solutions.
            </p>
          </div>

          <div className="shrink-0">
            <Button href="#contact" variant="secondary" size="md">
              <span>View All Projects</span>
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* 3 Projects Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sampleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* Ready to Start Your Project CTA Bar (Reference Element) */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-navy-800 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 p-6 text-white shadow-2xl sm:p-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-400/20 text-gold-400 ring-1 ring-gold-400/40">
                <Trophy className="size-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  Ready to Start Your Project?
                </h3>
                <p className="text-sm text-slate-300">
                  Let&apos;s turn your vision into a robust, high-performance digital product.
                </p>
              </div>
            </div>

            <Button href="#contact" variant="gold" size="md" className="shrink-0">
              <span>Get in Touch</span>
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* Our Valued Clients Bar (Reference Signature Element) */}
        <div className="mt-16 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
            Our Valued Clients
          </p>
          <h4 className="mt-2 text-xl font-bold text-navy-950">
            Trusted by Forward-Thinking Organizations Across Tanzania
          </h4>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {trustedClients.map((client) => (
              <div
                key={client.name}
                className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-5 py-3 shadow-soft transition-all duration-300 hover:border-brand-300 hover:shadow-card hover:-translate-y-0.5"
              >
                <div className="grid size-9 place-items-center rounded-xl bg-blue-50 text-brand-700">
                  <Building className="size-4.5" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-navy-900">{client.name}</p>
                  <p className="text-[0.625rem] font-medium text-slate-400">{client.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
