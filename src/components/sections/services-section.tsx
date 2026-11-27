import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ServiceCard } from "@/components/ui/service-card";
import { primaryServices } from "@/config/services";

export function ServicesSection() {
  return (
    <Section id="services" className="bg-slate-50/70 py-20 scroll-mt-24 sm:py-24">
      <Container>
        {/* Section Heading */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-gold-700">
            <Sparkles className="size-3 text-gold-600" />
            <span>Our Services</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
            Comprehensive IT Solutions <br className="hidden sm:inline" />
            <span className="text-gradient">for a Digital World</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            From custom software to IT consulting, we provide end-to-end solutions
            tailored to your business needs.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {primaryServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft text-center sm:p-8">
          <div className="mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row sm:text-left">
            <div>
              <h3 className="text-lg font-bold text-navy-950">
                Need a custom technology solution tailored specifically to your operations?
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Our engineering team builds custom workflows, integrations, and enterprise systems.
              </p>
            </div>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 shrink-0 rounded-full bg-navy-950 px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:bg-brand-700 hover:shadow-card hover:-translate-y-0.5"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="size-4 text-gold-400" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
