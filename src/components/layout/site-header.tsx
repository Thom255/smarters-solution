"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (mql.matches) setOpen(false);
    };
    mql.addEventListener("change", onResize);
    return () => mql.removeEventListener("change", onResize);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-ink-100 bg-white/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="rounded-lg"
          onClick={closeMenu}
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-50 hover:text-ink-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href={siteConfig.cta.href}
            size="sm"
            className="hidden sm:inline-flex"
          >
            {siteConfig.cta.label}
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-11 items-center justify-center rounded-full border border-ink-200 bg-white/80 text-ink-800 transition-colors hover:border-brand-300 hover:text-brand-600 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>        <div
        id="mobile-navigation"
        className={cn(
          "overflow-hidden border-t border-ink-100 bg-white/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 ease-out-soft lg:hidden",
          open
            ? "max-h-96 border-t opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="rounded-xl px-3 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-ink-50 hover:text-ink-950"
            >
              {item.label}
            </Link>
          ))}

          <div className="my-2 border-t border-ink-100" />

          <Button
            href={siteConfig.cta.href}
            size="sm"
            className="w-full sm:hidden"
            onClick={closeMenu}
          >
            {siteConfig.cta.label}
            <ArrowRight className="size-4" />
          </Button>
        </Container>
      </div>
    </header>
  );
}
