import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Mail,
  Phone,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  type InquiryResult,
  type InquiryFieldErrors,
} from "./actions";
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
  let subtitle: React.ReactNode | undefined;
  let reference: string | undefined;
  let isSubmitting = false;

  if (isLoading(state)) {
    heading = siteConfig.contactPage.title;
    subtitle = "Sending your enquiry…";
    isSubmitting = true;
  } else if (isOk(state)) {
    heading = "Thanks — we have your project enquiry";
    subtitle =
      "We review every message and come back within one business day. If your project is urgent, copy the reference number below and mention it when you follow up.";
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
      <Section
        spacing="compact"
        className="border-b border-ink-100 bg-ink-50/60"
      >
        <Container>
          <div className="mx-auto max-w-6xl lg:max-w-none">
            <Badge tone="dark" dot>
              Contact us
            </Badge>
            <SectionHeading
              title={heading}
              description={subtitle}
              align="center"
              tone="light"
              className="mt-5"
            />
            {reference && (
              <p className="mt-4 text-sm text-ink-500">
                Reference:{" "}
                <span className="font-mono text-brand-600">{reference}</span>
              </p>
            )}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl tracking-[-0.02em] sm:text-2xl">
                  Get in touch
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-500 sm:max-w-md sm:text-base">
                  Tell us what you are building and which service you are
                  interested in. We will reply with a short next step, not a
                  generic form confirmation.
                </p>
              </div>

              <div className="rounded-2xl border border-ink-100 bg-white p-4 sm:p-6 shadow-soft">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-800 sm:text-sm">
                  Email
                </h3>
                <a
                  href={mailtoSubject("Project enquiry — Smarter Solution")}
                  className="mt-2 inline-flex items-center gap-2.5 rounded-xl border border-ink-100 bg-white px-3.5 py-2.5 text-sm text-ink-800 transition-colors hover:border-brand-200 hover:text-brand-700 hover:bg-brand-50/60"
                >
                  <Mail className="size-4 text-brand-500" />
                  {siteConfig.contact.email}
                  <ArrowRight className="ml-auto size-4 text-brand-400" />
                </a>
              </div>

              {siteConfig.contact.phone && (
                <div className="rounded-2xl border border-ink-100 bg-white p-4 sm:p-6 shadow-soft">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-800 sm:text-sm">
                    Phone
                  </h3>
                  <a
                    href={`tel:${sanitisePhoneNumber(
                      siteConfig.contact.phone,
                    )}`}
                    className="mt-2 inline-flex items-center gap-2.5 rounded-xl border border-ink-100 bg-white px-3.5 py-2.5 text-sm text-ink-800 transition-colors hover:border-brand-200 hover:text-brand-700 hover:bg-brand-50/60"
                  >
                    <Phone className="size-4 text-brand-500" />
                    {siteConfig.contact.phone}
                  </a>
                </div>
              )}

              {siteConfig.contact.whatsapp && (
                <div className="rounded-2xl border border-ink-100 bg-white p-4 sm:p-6 shadow-soft">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-800 sm:text-sm">
                    WhatsApp
                  </h3>
                  <a
                    href={`https://wa.me/${sanitisePhoneNumber(
                      siteConfig.contact.whatsapp,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2.5 rounded-xl border border-ink-100 bg-white px-3.5 py-2.5 text-sm text-ink-800 transition-colors hover:border-brand-200 hover:text-brand-700 hover:bg-brand-50/60"
                  >
                    <svg
                      className="size-4 shrink-0 text-green-500"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M17.472 13.422a14.972 14.972 0 0 0 1.846-3.874c-.224-.916-.89-1.966-2.054-2.996C12.774 6.21 9.938 4.05 6.5 4.05c-3.438 0-6.285 2.16-7.354 5.116a15.092 15.092 0 0 0-2.054 2.996c-.224.916.03 1.952 1.28 2.824a14.932 14.932 0 0 0 4.47 1.289c1.184.07 2.275.38 3.212 1.043 1.487 1.044 2.348 2.689 2.348 4.307 0 1.618-.86 3.263-2.348 4.307a14.978 14.978 0 0 0 3.212 1.043c2.02.48 3.11 1.79 3.334 2.972a14.93 14.93 0 0 0 1.846 3.874c.08.34.12.69.12 1.05 0 .36-.04.71-.12 1.05a14.94 14.94 0 0 0-1.846 3.874c-.224.916-.89 1.966-2.054 2.996-2.14 1.96-4.987 3.913-7.426 3.913-3.438 0-6.285-2.16-7.354-5.116a15.092 15.092 0 0 0-2.054-2.996c-.224-.916.03-1.952 1.28-2.824a14.932 14.932 0 0 0 4.47-1.289c1.184-.07 2.275-.38 3.212-1.043 1.487-1.044 2.348-2.689 2.348-4.307 0-1.618-.86-3.263-2.348-4.307a14.925 14.925 0 0 0-3.212-1.043c-2.02-.48-3.11-1.79-3.334-2.972a14.94 14.94 0 0 0-.846-3.874c-.08-.34-.12-.69-.12-1.05 0-.36.04-.71.12-1.05Z" />
                    </svg>
                    {siteConfig.contact.whatsapp}
                  </a>
                </div>
              )}

              <div className="rounded-2xl border border-ink-100 bg-white p-4 sm:p-6 shadow-soft">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-800 sm:text-sm">
                  Location
                </h3>
                <p className="mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-ink-500">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-brand-500"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.contact.location}</span>
                </p>
              </div>

              <div className="rounded-2xl border border-ink-100 bg-white p-4 sm:p-6 shadow-soft">
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-800 sm:text-sm">
                  Business enquiry
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  The quickest way to start is to send a short project enquiry
                  through the form. If you have an urgent need, mention the
                  timeline in the message and we will prioritise the reply.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-ink-100 bg-white p-5 sm:p-6 shadow-soft sm:p-8">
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
