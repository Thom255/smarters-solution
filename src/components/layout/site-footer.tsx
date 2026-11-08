import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageSquare, Phone } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

/**
 * Cached so the copyright year is prerendered once instead of being an
 * unstable value during static rendering (Cache Components).
 */
async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className="relative overflow-hidden bg-ink-950 text-ink-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-invert opacity-50 mask-fade-bottom"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[140px]"
      />

      <Container className="relative">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.3fr] lg:py-20">
          <div className="max-w-xs">
            <Logo tone="dark" />
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              {siteConfig.message}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent-400"
              />
              {siteConfig.contact.availability}
            </p>
          </div>

          <nav aria-label="Company" className="text-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Company
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {siteConfig.footer.company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-ink-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="text-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Services
            </h2>
            <ul className="mt-3.5 space-y-2.5">
              {siteConfig.footer.services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-ink-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>          <div className="text-sm">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-ink-400 transition-colors hover:text-white"
                >
                  <Mail className="size-3.5 text-brand-400" />
                  {siteConfig.contact.email}
                </a>
              </li>
              {siteConfig.contact.phone && (
                <li className="inline-flex items-center gap-2.5 text-ink-400">
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="transition-colors hover:text-white"
                    aria-label={`Call ${siteConfig.contact.phone}`}
                  >
                    <Phone className="size-3.5 text-brand-400" />
                    {siteConfig.contact.phone}
                  </a>
                </li>
              )}
              {siteConfig.contact.whatsapp && (
                <li className="inline-flex items-center gap-2.5 text-ink-400">
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                    aria-label={`Chat on WhatsApp at ${siteConfig.contact.phone}`}
                  >
                    <MessageSquare className="size-3.5 text-green-400" />
                    WhatsApp
                  </a>
                </li>
              )}
              <li className="inline-flex items-center gap-2 text-ink-400">
                <MapPin className="size-3.5 text-brand-400" />
                {siteConfig.contact.location}
              </li>
              <li>
                <a
                  href={siteConfig.cta.href}
                  className="mt-1 inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-brand-300"
                  style={{ display: "inline-block" }}
                >
                  {siteConfig.cta.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="text-ink-500">{siteConfig.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
