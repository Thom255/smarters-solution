import { ArrowRight, Mail, MapPin, MessageSquare, Phone, Rocket } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

const mailto = `mailto:${siteConfig.contact.email}`;
const projectMailto = `${mailto}?subject=${encodeURIComponent(
  "Project enquiry for Smarter Solution",
)}`;

export function ContactSection() {
  return (
    <Section
      id="contact"
      className="overflow-hidden border-t border-white/5 bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-invert opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 size-[60rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[180px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-40 size-[30rem] rounded-full bg-accent-500/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-20 size-40 rounded-full bg-brand-500/10 blur-3xl"
      />

      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Badge tone="dark" dot>
            Start a conversation
          </Badge>

          <h2 className="mt-6 text-4xl leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem]">
            Have an Idea?{" "}
            <br className="hidden sm:block" />
            Let&apos;s Build Something{" "}
            <span className="text-gradient-light">Smarter.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg">
            Tell us about your business, your goals and the problem you want
            solved. We will come back with a clear, practical next step.
          </p>

          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              href={projectMailto}
              size="lg"
              className="w-full sm:w-auto group"
            >
              <Rocket className="size-4 mr-1" aria-hidden="true" />
              Start a Project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Button>
            <Button
              href={mailto}
              variant="outlineLight"
              size="lg"
              className="w-full sm:w-auto group"
            >
              Contact Us
              <Mail className="size-4 transition-colors duration-300 group-hover:text-brand-300" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 text-sm text-ink-400 sm:flex-row sm:gap-6">
            <a
              href={mailto}
              className="inline-flex items-center gap-2 text-ink-300 transition-colors hover:text-white hover:text-brand-300"
            >
              <div className="relative grid size-5.5 place-items-center rounded-full border border-white/10 bg-white/5 p-1">
                <Mail className="size-2.5 text-brand-300" aria-hidden="true" />
              </div>
              {siteConfig.contact.email}
            </a>
            {siteConfig.contact.phone && (
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="inline-flex items-center gap-2 text-ink-300 transition-colors hover:text-white hover:text-brand-300"
              >
                <div className="relative grid size-5.5 place-items-center rounded-full border border-white/10 bg-white/5 p-1">
                  <Phone className="size-2.5 text-brand-300" aria-hidden="true" />
                </div>
                {siteConfig.contact.phone}
              </a>
            )}
            {siteConfig.contact.whatsapp && (
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-300 transition-colors hover:text-white hover:text-brand-300"
              >
                <div className="relative grid size-5.5 place-items-center rounded-full border border-white/10 bg-white/5 p-1">
                  <MessageSquare className="size-2.5 text-brand-300" aria-hidden="true" />
                </div>
                WhatsApp
              </a>
            )}
            <span className="inline-flex items-center gap-2 text-ink-300">
              <div className="relative grid size-5.5 place-items-center rounded-full border border-white/10 bg-white/5 p-1">
                <MapPin className="size-2.5 text-brand-300" aria-hidden="true" />
              </div>
              {siteConfig.contact.location}
            </span>
          </div>

          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs text-ink-500">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              <span className="relative grid size-1.5 place-items-center rounded-full bg-emerald-400" />
              Available for new projects
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
              <span className="relative grid size-1.5 place-items-center rounded-full bg-accent-400" />
              One business day response
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
