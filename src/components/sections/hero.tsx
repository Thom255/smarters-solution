import { ArrowRight, Code2, Cpu, Headphones, Play, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { HeroVisual } from "@/components/ui/hero-visual";
import { siteConfig } from "@/config/site";

const quickServices = [
  {
    icon: Code2,
    title: "Software Development",
    desc: "Build powerful solutions",
    href: "#services",
  },
  {
    icon: Cpu,
    title: "IT Consulting",
    desc: "Get expert advice",
    href: "#services",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Stay secure always",
    href: "#services",
  },
  {
    icon: Headphones,
    title: "Tech Support",
    desc: "We are here for you",
    href: "#services",
  },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-[#071324] pt-8 pb-16 lg:pt-14 lg:pb-24">
      {/* Background Decorative Tech Gradients & Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.25),rgba(255,255,255,0))]" />
        <div className="absolute top-0 right-1/4 size-[40rem] rounded-full bg-blue-600/15 blur-[160px]" />
        <div className="absolute bottom-1/3 left-10 size-[32rem] rounded-full bg-gold-500/10 blur-[150px]" />
        <div className="absolute inset-x-0 top-0 h-full bg-grid-invert opacity-30" />
        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#071324] to-transparent" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Left Text Column */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-300 backdrop-blur-md">
              <Sparkles className="size-3.5 text-gold-400" />
              <span>Innovative Tech Solutions</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 text-4xl leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem]">
              Innovative Solutions,
              <br />
              <span className="text-gradient-gold">Smarter Future.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {siteConfig.heroMessage}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Button
                href="#services"
                variant="gold"
                size="lg"
                className="w-full sm:w-auto group shadow-gold"
              >
                <span>Explore Our Services</span>
                <span className="grid size-6 place-items-center rounded-full bg-navy-950/20 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="size-3.5 text-navy-950" />
                </span>
              </Button>

              <Button
                href="#about"
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto group"
              >
                <span className="grid size-6 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-gold-400/20">
                  <Play className="size-3 text-gold-400 fill-gold-400 ml-0.5" />
                </span>
                <span>Watch Our Story</span>
              </Button>
            </div>

            {/* Tanzania Tech Credibility Pill */}
            <div className="mt-8 flex items-center gap-2.5 text-xs font-medium text-slate-400">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Dar es Salaam, Tanzania • Available for Enterprise & Growth Projects</span>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="w-full">
            <HeroVisual />
          </div>
        </div>

        {/* Floating Quick Services Highlight Bar (Reference Signature Element) */}
        <div className="mt-14 lg:mt-20">
          <div className="rounded-3xl border border-white/15 bg-gradient-to-r from-navy-900/90 via-navy-800/80 to-navy-900/90 p-3 shadow-2xl backdrop-blur-xl ring-1 ring-white/10 sm:p-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {quickServices.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-all duration-300 hover:border-gold-400/40 hover:bg-white/[0.08] hover:-translate-y-0.5"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-gold-400/20 to-gold-600/10 text-gold-400 ring-1 ring-gold-400/30 transition-all duration-300 group-hover:bg-gold-400 group-hover:text-navy-950 group-hover:shadow-gold">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="truncate text-sm font-semibold text-white transition-colors group-hover:text-gold-300">
                        {item.title}
                      </h4>
                      <p className="truncate text-xs text-slate-400">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
