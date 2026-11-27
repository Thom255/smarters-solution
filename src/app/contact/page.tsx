import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin, MessageSquare, Phone, Sparkles } from "lucide-react";

import { Container } from "@/components/ui/container";
import { DarEsSalaamMap } from "@/components/ui/dar-es-salaam-map";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { type InquiryResult, type InquiryFieldErrors } from "./actions";
import { ContactFormClient } from "./contact-form-client";

export const metadata: Metadata = {
  title: siteConfig.contactPage.title,
  description: siteConfig.contactPage.description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `${siteConfig.contactPage.title} | ${siteConfig.name}`,
    description: siteConfig.contactPage.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.contactPage.title} | ${siteConfig.name}`,
    description: siteConfig.contactPage.description,
  },
};

function isOk(
  state: InquiryResult,
): state is { status: "ok"; reference: string } {
  return state.status === "ok";
}

function isError(
  state: InquiryResult,
): state is { status: "error"; message: string } {
  return state.status === "error";
}

function isValidation(
  state: InquiryResult,
): state is {
  status: "validation";
  errors: InquiryFieldErrors;
  message: string;
} {
  return state.status === "validation";
}

function isLoading(
  state: InquiryResult,
): state is { status: "loading" } {
  return state.status === "loading";
}

function mailtoSubject(subject: string) {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}`;
}

function sanitisePhoneNumber(value: string | undefined): string {
  return (value ?? "").replace(/[^0-9+]/g, "");
}

export default function ContactPage({
  forwardedState,
}: {
  forwardedState?: InquiryResult;
}) {
  const state: InquiryResult = forwardedState ?? { status: "loading" };

  let heading: React.ReactNode = siteConfig.contactPage.title;
  let subtitle: React.ReactNode | undefined = siteConfig.contactPage.description;
  let reference: string | undefined;
  let isSubmitting = false;

  if (isLoading(state)) {
    heading = siteConfig.contactPage.title;
    subtitle = "Sending your inquiry…";
    isSubmitting = true;
  } else if (isOk(state)) {
    heading = "Thank You — Inquiry Received";
    subtitle =
      "We review every message and follow up within one business day. If your project is urgent, please mention your reference number when calling.";
    reference = state.reference;
  } else if (isError(state)) {
    heading = "Something went wrong";
    subtitle = state.message;
  } else if (isValidation(state)) {
    heading = "Please check the form";
    subtitle = state.message;
  }

  const showIdleForm =
    !isLoading(state) &&
    !isOk(state) &&
    !isError(state) &&
    !isValidation(state);
  const showValidationForm =
    isValidation(state) && !isOk(state) && !isError(state);

  return (
    <>
      {/* Premium Navy Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-[#0b1728] py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-invert opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[140px]"
        />

        <Container className="relative text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-gold-300">
            <Sparkles className="size-3 text-gold-400" />
            <span>Connect with Us</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {heading}
          </h1>

          {subtitle && (
            <p className="mt-4 mx-auto max-w-2xl text-base text-slate-300 sm:text-lg">
              {subtitle}
            </p>
          )}

          {reference && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/15 px-4 py-2 text-sm text-gold-300">
              <span>Your Reference Code:</span>
              <span className="font-mono font-bold text-white">{reference}</span>
            </div>
          )}
        </Container>
      </section>

      {/* Main Content Form & Contact Info */}
      <Section spacing="default" className="bg-slate-50/70 py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            {/* Left Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-navy-950">
                  Our Office &amp; Details
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Reach out directly by phone, email, or WhatsApp, or submit your project
                  scope through the secure inquiry form.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Direct Email
                </p>
                <a
                  href={mailtoSubject("Project inquiry — Smarters Solution")}
                  className="mt-2 inline-flex items-center gap-3 text-base font-bold text-navy-950 transition-colors hover:text-brand-600"
                >
                  <Mail className="size-5 text-gold-500" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </div>

              {siteConfig.contact.phone && (
                <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Phone Support
                  </p>
                  <a
                    href={`tel:${sanitisePhoneNumber(siteConfig.contact.phone)}`}
                    className="mt-2 inline-flex items-center gap-3 text-base font-bold text-navy-950 transition-colors hover:text-brand-600"
                  >
                    <Phone className="size-5 text-gold-500" />
                    <span>{siteConfig.contact.phone}</span>
                  </a>
                </div>
              )}

              {siteConfig.contact.whatsapp && (
                <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    WhatsApp Chat
                  </p>
                  <a
                    href={`https://wa.me/${sanitisePhoneNumber(siteConfig.contact.whatsapp)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-3 text-base font-bold text-navy-950 transition-colors hover:text-brand-600"
                  >
                    <MessageSquare className="size-5 text-emerald-500" />
                    <span>+{siteConfig.contact.whatsapp}</span>
                  </a>
                </div>
              )}

              {/* Real Workplace Environment Photo */}
              <div className="relative aspect-[16/8] overflow-hidden rounded-3xl border border-slate-200/80 bg-navy-950 shadow-soft">
                <img
                  src="/images/contact-office.jpg"
                  alt="Modern corporate office and technology consulting environment at Smarters Solution"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-xl bg-navy-900/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md border border-white/10">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Dar es Salaam Engineering &amp; Client Center</span>
                </div>
              </div>

              <DarEsSalaamMap />
            </div>

            {/* Right Contact Form Card */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
              {(showIdleForm || showValidationForm) && (
                <ContactFormClient
                  initialState={state}
                  isSubmitting={isSubmitting}
                />
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
