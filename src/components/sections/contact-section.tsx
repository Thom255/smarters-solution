import { Clock, Mail, MapPin, Phone, Sparkles } from "lucide-react";

import { Container } from "@/components/ui/container";
import { DarEsSalaamMap } from "@/components/ui/dar-es-salaam-map";
import { HomepageContactForm } from "@/components/ui/homepage-contact-form";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us Anytime",
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone}`,
    action: "Call directly",
  },
  {
    icon: Mail,
    title: "Send Us an Email",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    action: "Send email",
  },
  {
    icon: MapPin,
    title: "Our Location",
    value: siteConfig.contact.location,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Dar es Salaam, Tanzania")}`,
    action: "View location",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: siteConfig.contact.hours ?? "Mon – Fri: 8:00 AM – 5:00 PM",
    href: undefined,
    action: "Business hours",
  },
];

export function ContactSection() {
  return (
    <Section id="contact" className="bg-slate-50/70 py-20 scroll-mt-24 sm:py-28">
      <Container>
        {/* Section Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-gold-700">
            <Sparkles className="size-3 text-gold-600" />
            <span>Contact Us</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
            Get In Touch
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            We&apos;d love to hear from you. Reach out to us for any software inquiries,
            technology advisory, partnerships, or support.
          </p>
        </div>

        {/* Split Grid: Left Information & Map, Right Contact Form */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          {/* Left Column: Contact Cards + Map */}
          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {contactCards.map((card) => {
                const Icon = card.icon;
                const CardWrapper = card.href ? "a" : "div";

                return (
                  <CardWrapper
                    key={card.title}
                    href={card.href}
                    target={card.href?.startsWith("http") ? "_blank" : undefined}
                    rel={card.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-start gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-brand-600 ring-1 ring-blue-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="size-5.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">{card.title}</p>
                      <p className="mt-1 text-sm font-bold text-navy-950 group-hover:text-brand-600 transition-colors truncate">
                        {card.value}
                      </p>
                    </div>
                  </CardWrapper>
                );
              })}
            </div>

            {/* Real Workplace Environment Photo */}
            <div className="relative aspect-[16/7] overflow-hidden rounded-3xl border border-slate-200/80 bg-navy-950 shadow-soft">
              <img
                src="/images/contact-office.jpg"
                alt="Modern corporate office and technology consulting environment at Smarters Solution"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl bg-navy-900/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md border border-white/10">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Executive Office &amp; Engineering Center • Dar es Salaam</span>
              </div>
            </div>

            {/* Dar es Salaam Location Map */}
            <div className="mt-1">
              <DarEsSalaamMap />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div>
            <HomepageContactForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
