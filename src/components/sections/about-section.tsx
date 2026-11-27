import { ArrowRight, CheckCircle2, Compass, Eye, HeartHandshake, ShieldCheck, Target, Users2 } from "lucide-react";
import Link from "next/link";

import { AboutBuildingVisual } from "@/components/ui/about-building-visual";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

const stats = [
  { value: "100+", label: "Happy Clients" },
  { value: "200+", label: "Projects Delivered" },
  { value: "5+", label: "Years Experience" },
  { value: "99%", label: "Client Satisfaction" },
];

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "To deliver innovative, reliable and affordable technology solutions that empower businesses and communities.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    desc: "To be the most trusted and preferred technology partner in Tanzania and across Africa.",
  },
  {
    icon: Compass,
    title: "Our Core Values",
    desc: "Innovation, Integrity, Engineering Excellence, and Uncompromising Customer Focus.",
  },
];

const checkHighlights = [
  "Innovation Driven Engineering",
  "100% Client-Focused Solutions",
  "Trusted Long-Term Technology Partner",
];

export function AboutSection() {
  return (
    <Section id="about" className="bg-white py-20 scroll-mt-24 sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left Text Content */}
          <div>
            {/* Pill Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-gold-700">
              <span>About Us</span>
            </div>

            {/* Main Title */}
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
              Your Trusted Technology <br className="hidden sm:inline" />
              <span className="text-gradient">Partner in Tanzania</span>
            </h2>

            {/* Narrative */}
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              <p>
                <strong className="text-navy-950">Smarters Company Limited</strong> is a
                forward-thinking technology company based in Dar es Salaam, Tanzania. We specialize
                in software development, IT consulting, cybersecurity, cloud architecture, and
                digital transformation solutions.
              </p>
              <p>
                We design and engineer digital systems shaped around your real operational workflows—helping
                institutions, established enterprises, and growing businesses operate smarter, scale
                efficiently, and lead in a digital economy.
              </p>
            </div>

            {/* Checkpoints with Gold Icons */}
            <div className="mt-7 flex flex-wrap gap-4">
              {checkHighlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-navy-900 sm:text-sm"
                >
                  <CheckCircle2 className="size-4 text-gold-500" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            {/* Pillars Cards (Mission, Vision, Values) */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4 transition-all hover:border-brand-200 hover:bg-white hover:shadow-soft"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-blue-100/70 text-brand-600">
                      <Icon className="size-4.5" />
                    </span>
                    <h4 className="mt-3 text-sm font-bold text-navy-950">
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Action Button */}
            <div className="mt-8 flex items-center gap-4">
              <Button href="#contact" variant="gold" size="md">
                <span>Learn More About Us</span>
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>

          {/* Right Visual Image Frame */}
          <div className="w-full">
            <AboutBuildingVisual />
          </div>
        </div>

        {/* Verified Stats Bar (Reference Element) */}
        <div className="mt-16 rounded-3xl border border-slate-200/80 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 p-6 text-white shadow-card sm:p-10">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-3xl font-extrabold tracking-tight text-gold-400 sm:text-4xl lg:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-300 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
