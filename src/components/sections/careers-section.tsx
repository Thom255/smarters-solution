import { ArrowRight, Briefcase, CheckCircle2, ChevronRight, Mail, Sparkles, Users } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { jobOpenings } from "@/config/company";
import { siteConfig } from "@/config/site";

const cultureBenefits = [
  "Competitive compensation & performance bonuses",
  "Continuous learning, technical certifications & growth",
  "Collaborative, supportive, and inclusive culture",
  "High-impact projects serving enterprises across Africa",
];

export function CareersSection() {
  return (
    <Section id="careers" className="bg-slate-50/70 py-20 scroll-mt-24 sm:py-28">
      <Container>
        {/* Main Careers Banner (Reference Signature Split Design) */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-navy-800 bg-gradient-to-br from-navy-950 via-navy-900 to-[#0c1f3d] p-8 text-white shadow-2xl sm:p-12 lg:p-14">
          {/* Subtle Ambient Tech Glows */}
          <div className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-blue-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 bottom-0 size-80 rounded-full bg-gold-400/10 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/15 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-gold-300">
                <Sparkles className="size-3 text-gold-400" />
                <span>Careers at Smarters</span>
              </div>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Be Part of Our <br />
                <span className="text-gradient-gold">Innovative Team</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                At Smarters Solution, we believe in people, innovation, and growth.
                We are always seeking talented and motivated engineers, problem-solvers,
                and technical leaders to shape the future of technology in Tanzania.
              </p>

              {/* Benefits with Gold Checkmarks */}
              <ul className="mt-6 space-y-3">
                {cultureBenefits.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="size-4.5 shrink-0 text-gold-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={`mailto:${siteConfig.contact.email}?subject=Career%20Inquiry%20-%20Smarters%20Solution`} variant="gold" size="md">
                  <span>Send Your Application</span>
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>

            {/* Right Team Collaboration Real Photography */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/20 bg-navy-950 p-2 shadow-card ring-1 ring-gold-400/30">
                <div className="relative h-full w-full overflow-hidden rounded-2xl bg-navy-900">
                  <img
                    src="/images/team/team-collaboration.jpg"
                    alt="Smarters Solution technology team collaborating in a modern office"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-xl bg-navy-900/90 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md border border-white/10 shadow-lg">
                    <Users className="size-3.5 text-gold-400" />
                    <span>Workplace &amp; Engineering Culture</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Current Opportunities Grid (Reference Element) */}
        <div className="mt-14">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-navy-950 sm:text-3xl">
              Current Opportunities
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Explore available positions and help build the future of software in East Africa.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobOpenings.map((job) => (
              <div
                key={job.title}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-700">
                      {job.department}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {job.type}
                    </span>
                  </div>

                  <h4 className="mt-4 text-lg font-bold text-navy-950 group-hover:text-brand-600 transition-colors">
                    {job.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">{job.location}</p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=Application%20for%20${encodeURIComponent(job.title)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 transition-colors hover:text-brand-700"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Don't see a suitable role banner */}
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-center shadow-soft sm:p-8">
            <div className="mx-auto flex max-w-2xl flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="text-center sm:text-left">
                <h4 className="text-base font-bold text-navy-950">
                  Don&apos;t see a suitable role right now?
                </h4>
                <p className="mt-1 text-xs text-slate-500">
                  Send us your CV and portfolio. We keep qualified profiles on file for upcoming expansions.
                </p>
              </div>
              <Button
                href={`mailto:${siteConfig.contact.email}?subject=General%20CV%20Submission`}
                variant="gold"
                size="sm"
                className="shrink-0"
              >
                <Mail className="size-3.5" />
                <span>Send Your CV</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
