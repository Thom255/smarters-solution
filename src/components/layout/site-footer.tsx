import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, Send } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function YouTubeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCopyrightYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-300 border-t border-white/10">
      {/* Background Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-invert opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[160px]"
      />

      <Container className="relative">
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_1.4fr] lg:py-20">
          {/* Brand & Mission Column */}
          <div className="max-w-sm">
            <Logo tone="dark" />
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Empowering businesses and individuals across Tanzania and Africa with
              innovative, secure, and reliable digital technology solutions.
            </p>

            {/* Social Icons (Reference Elements) */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950 hover:-translate-y-0.5"
              >
                <FacebookIcon className="size-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950 hover:-translate-y-0.5"
              >
                <TwitterIcon className="size-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950 hover:-translate-y-0.5"
              >
                <LinkedInIcon className="size-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-gold-400 hover:bg-gold-500 hover:text-navy-950 hover:-translate-y-0.5"
              >
                <YouTubeIcon className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <nav aria-label="Quick Links" className="text-sm">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-gold-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services Column */}
          <nav aria-label="Our Services" className="text-sm">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.footer.services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-gold-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter & Contact Column */}
          <div className="text-sm">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Stay Connected
            </h3>
            <p className="mt-3 text-xs text-slate-400">
              Subscribe to our newsletter for updates on emerging technology trends in East Africa.
            </p>

            <form
              action="#contact"
              className="mt-4 flex items-center rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm focus-within:border-gold-400"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent px-3 py-1.5 text-xs text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-500 text-navy-950 transition-transform hover:scale-105"
              >
                <Send className="size-3.5" />
              </button>
            </form>

            <ul className="mt-6 space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2.5">
                <MapPin className="size-3.5 text-gold-400 shrink-0" />
                <span>{siteConfig.contact.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-3.5 text-gold-400 shrink-0" />
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-white transition-colors">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-3.5 text-gold-400 shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-white transition-colors">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Copyright & Back to Top */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.legalName}. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="#contact" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-600">•</span>
            <Link href="#contact" className="hover:text-gold-400 transition-colors">
              Terms of Service
            </Link>
            <span className="text-slate-600">•</span>
            <a
              href="#"
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 text-gold-400 hover:text-gold-300 font-semibold"
            >
              <span>Back to Top</span>
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
