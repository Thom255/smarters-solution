import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceCard } from "@/components/ui/service-card";
import { homepageServices } from "@/config/services";

export function ServicesSection() {
  return (
    <Section id="services" className="bg-gradient-to-b from-white via-ink-50/30 to-white scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Digital products built around{" "}
              <span className="text-gradient">your business.</span>
            </>
          }
          description="From the website your customers see to the systems your team runs on, every solution is designed, built and supported by one team."
          className="max-w-2xl"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homepageServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 p-5 text-center">
          <p className="text-sm text-ink-600">
            Need something outside this list?{" "}
            <Link
              href="#contact"
              className="font-medium text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
            >
              Tell us what you are building
            </Link>
            .
          </p>
        </div>
      </Container>
    </Section>
  );
}
