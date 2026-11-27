"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Send, X } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("/");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ["contact", "careers", "work", "services", "about"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveHash(`/#${section}`);
            return;
          }
        }
      }
      if (window.scrollY < 200) {
        setActiveHash("/");
      }
    };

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
          ? "border-b border-white/10 bg-navy-950/90 shadow-2xl backdrop-blur-xl"
          : "border-b border-white/5 bg-navy-950/80 backdrop-blur-md",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          className="rounded-lg transition-transform hover:opacity-95"
          onClick={closeMenu}
        >
          <Logo tone="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="hidden items-center gap-1.5 lg:flex">
          {siteConfig.nav.map((item) => {
            const isActive =
              item.href === activeHash ||
              (item.href === "/" && activeHash === "/");

            const hasDropdown =
              item.label === "About Us" || item.label === "Our Services";

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-gold-500/15 font-semibold text-gold-400 ring-1 ring-gold-400/30"
                    : "text-slate-200 hover:bg-white/5 hover:text-white",
                )}
              >
                <span>{item.label}</span>
                {hasDropdown && (
                  <ChevronDown className="size-3.5 opacity-60 transition-transform group-hover:translate-y-0.5 group-hover:opacity-100" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Button
            href={siteConfig.cta.href}
            variant="gold"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <span>{siteConfig.cta.label}</span>
            <Send className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-gold-400/50 hover:bg-white/10 hover:text-white lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={cn(
          "overflow-hidden border-t border-white/10 bg-navy-950/98 backdrop-blur-2xl transition-[max-height,opacity] duration-300 ease-out-soft lg:hidden",
          open
            ? "max-h-[30rem] opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <Container className="flex flex-col gap-1.5 py-5">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={cn(
                "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                item.href === activeHash
                  ? "bg-gold-500/15 font-semibold text-gold-400 ring-1 ring-gold-400/20"
                  : "text-slate-200 hover:bg-white/5 hover:text-white",
              )}
            >
              <span>{item.label}</span>
              {(item.label === "About Us" || item.label === "Our Services") && (
                <ChevronDown className="size-4 opacity-50" />
              )}
            </Link>
          ))}

          <div className="my-2 border-t border-white/10" />

          <Button
            href={siteConfig.cta.href}
            variant="gold"
            size="md"
            className="w-full"
            onClick={closeMenu}
          >
            <span>{siteConfig.cta.label}</span>
            <Send className="size-4" />
          </Button>

          <div className="mt-3 flex items-center justify-center gap-4 text-xs text-slate-400">
            <span>{siteConfig.contact.phone}</span>
            <span>•</span>
            <span>{siteConfig.contact.location}</span>
          </div>
        </Container>
      </div>
    </header>
  );
}
