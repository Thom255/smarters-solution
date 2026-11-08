import { ArrowRight, Smartphone, Globe2, Code2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const codeSample = `<Component>
  <Header brand="Smarters" />
  <Hero
    title="Digital Solutions"
    subtitle="Build smarter"
  />
  <Services>
    {services.map(...)}
  </Services>
</Component>`;

export function Hero() {
  const capabilities = [
    { label: siteConfig.capabilities[0], icon: Globe2 },
    { label: siteConfig.capabilities[1], icon: Smartphone },
    { label: siteConfig.capabilities[2], icon: Code2 },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50/40 via-white to-white">
      {/* Background effects */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-br from-brand-50/50 via-white to-accent-200/30" />
        <div className="absolute inset-x-0 top-0 h-[40rem] bg-grid mask-fade-bottom opacity-70" />
        <div className="absolute -top-64 left-1/4 size-[50rem] -translate-x-1/2 rounded-full bg-brand-300/20 blur-[160px]" />
        <div className="absolute -right-40 top-20 size-[36rem] rounded-full bg-accent-200/35 blur-[140px]" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white/60 to-transparent" />
      </div>

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left content */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Badge dot className="animate-fade-up">
              {siteConfig.legalName}
            </Badge>

            <h1 className="mt-6 max-w-2xl animate-fade-up text-4xl leading-[1.07] tracking-[-0.03em] [animation-delay:80ms] sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
              Technology That Makes Life{" "}
              <span className="text-gradient">Smarter.</span>
            </h1>

            <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ink-500 [animation-delay:160ms] sm:text-lg">
              {siteConfig.heroMessage}
            </p>

            <div className="mt-10 flex w-full animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:w-auto sm:flex-row">
              <Button href="#services" size="lg" className="w-full sm:w-auto group">
                Explore Our Services
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
              <Button
                href="#contact"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto group"
              >
                Contact Us
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
            </div>

            <ul className="mt-10 flex animate-fade-up flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-ink-600 [animation-delay:320ms] lg:justify-start">
              {capabilities.map(({ label, icon: Icon }) => (
                <li key={label} className="inline-flex items-center gap-2.5 rounded-full border border-ink-200 bg-white/80 px-4 py-2 shadow-soft transition-all duration-300 hover:border-brand-200 hover:bg-brand-50/50 hover:shadow-card">
                  <Icon className="size-4 text-brand-600" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Right visual */}
          <div className="animate-fade-up [animation-delay:220ms]">
            <div className="relative mx-auto w-full overflow-hidden sm:max-w-lg">
              {/* Soft glow behind devices */}
              <div className="absolute -inset-10 -z-10 rounded-3xl bg-gradient-to-tr from-brand-200/40 via-white to-accent-200/50 blur-3xl" />

              {/* Device showcase */}
              <div className="relative flex items-center justify-center overflow-hidden py-6 sm:py-0">
                {/* Ambient glow */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="size-56 sm:size-80 rounded-full bg-gradient-to-br from-brand-300/20 via-brand-400/10 to-accent-300/20 blur-3xl" />
                </div>

                <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:gap-8 lg:gap-12">
                  {/* Laptop - main focal point */}
                  <div className="flex w-full max-w-[380px] flex-col items-center lg:max-w-[440px]">
                    {/* Laptop shadow */}
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 h-5 w-[85%] rounded-full bg-ink-950/8 blur-2xl" />

                    {/* Laptop body */}
                    <div className="relative flex flex-col rounded-2xl border border-ink-200/50 bg-ink-950 shadow-card">
                      {/* Screen */}
                      <div className="relative flex aspect-[16/10] items-center justify-center rounded-2xl bg-ink-900 p-2">
                        <div className="relative w-full overflow-hidden rounded-xl bg-[#0a0e1a]">
                          {/* Screen gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-accent-500/5" />

                          {/* Screen content */}
                          <div className="flex h-full flex-col p-3">
                            {/* Window chrome */}
                            <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                              <span className="flex gap-1.5">
                                <span className="size-2 rounded-full bg-rose-400/80" />
                                <span className="size-2 rounded-full bg-amber-400/80" />
                                <span className="size-2 rounded-full bg-emerald-400/80" />
                              </span>
                              <div className="ml-auto flex items-center gap-2">
                                <span className="text-[0.5rem] font-medium uppercase tracking-wider text-white/30">
                                  Smarters Solution
                                </span>
                                <span className="h-1.5 w-10 rounded-full bg-white/5" />
                              </div>
                            </div>

                            {/* Workspace content */}
                            <div className="flex flex-1 items-start gap-2.5 pt-2.5">
                              {/* Left panel */}
                              <div className="flex w-full flex-col gap-2">
                                {/* Website preview */}
                                <div className="relative flex aspect-[5/3] overflow-hidden rounded-lg border border-white/5 bg-white">
                                  {/* Browser bar */}
                                  <div className="absolute left-0 right-0 top-0 z-10 flex items-center gap-1.5 bg-ink-50 px-1.5 py-1">
                                    <div className="flex gap-1">
                                      <span className="size-1.5 rounded-full bg-rose-400" />
                                      <span className="size-1.5 rounded-full bg-amber-400" />
                                      <span className="size-1.5 rounded-full bg-emerald-400" />
                                    </div>
                                    <span className="ml-auto h-1.5 w-12 rounded-full bg-ink-200" />
                                  </div>
                                  {/* Website content */}
                                  <div className="flex h-full flex-col">
                                    <header className="flex items-center justify-between border-b border-gray-100 bg-white/80 px-2.5 py-1.5">
                                      <div className="flex items-center gap-1">
                                        <div className="flex size-4.5 items-center justify-center rounded-md bg-gradient-to-br from-brand-500 to-brand-600 text-white text-[0.35rem] font-bold">
                                          S
                                        </div>
                                        <span className="text-[0.4rem] font-semibold text-ink-800">
                                          Smarters
                                        </span>
                                      </div>
                                      <nav className="flex items-center gap-1.5">
                                        <span className="text-[0.4rem] font-medium text-ink-400">
                                          Services
                                        </span>
                                        <span className="text-[0.4rem] font-medium text-ink-400">
                                          About
                                        </span>
                                        <span className="h-1.5 w-6 rounded-full bg-brand-400" />
                                      </nav>
                                    </header>
                                    <main className="flex flex-1 flex-col gap-1 p-2">
                                      <h2 className="text-[0.45rem] font-semibold text-ink-800 uppercase tracking-wider">
                                        Digital Solutions
                                      </h2>
                                      <p className="h-1.5 w-full rounded-full bg-gray-100" />
                                      <p className="h-1.5 w-4/5 rounded-full bg-gray-100" />
                                      <div className="mt-1 flex gap-1">
                                        <span className="h-4 w-14 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 text-[0.35rem] font-medium text-white">
                                          Get Started
                                        </span>
                                        <span className="h-4 w-10 rounded-full border border-gray-200 text-[0.35rem] font-medium text-ink-600">
                                          Learn More
                                        </span>
                                      </div>
                            </main>
                            <footer className="border-t border-gray-100 bg-gray-50 px-2 py-0.5">
                              <span className="text-[0.35rem] text-ink-400">
                                © 2024 Smarters Solution
                              </span>
                            </footer>
                          </div>
                                </div>

                                {/* Code preview */}
                                <div className="flex aspect-[4/3] overflow-hidden rounded-lg border border-white/5 bg-ink-900">
                                  <div className="flex h-full w-full flex-col p-1.5">
                                    <div className="flex items-center gap-1.5 border-b border-white/5 pb-1">
                                      <span className="text-[0.35rem] font-medium text-white/30">
                                        index.tsx
                                      </span>
                                      <span className="ml-auto flex gap-1">
                                        <span className="size-1.5 rounded-full bg-rose-400/60" />
                                        <span className="size-1.5 rounded-full bg-amber-400/60" />
                                        <span className="size-1.5 rounded-full bg-emerald-400/60" />
                                      </span>
                                    </div>
                                    <pre className="flex-1 text-[0.3rem] font-mono leading-relaxed text-white/40">
                                      {codeSample}
                                    </pre>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Keyboard base */}
                      <div className="flex h-2 items-center justify-center rounded-b-2xl border-t border-ink-200/50 bg-ink-800/50 px-3">
                        <div className="h-1 w-full max-w-[70%] rounded-full bg-ink-700/50" />
                      </div>
                    </div>
                  </div>

                  {/* Smartphone */}
                  <div className="flex h-[160px] w-[108px] shrink-0 items-center justify-center sm:h-[200px] sm:w-[130px]">
                    {/* Phone shadow */}
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-3 w-[90%] rounded-full bg-ink-950/10 blur-xl" />

                    {/* Phone body */}
                    <div className="relative flex h-full w-full flex-col rounded-[1.6rem] border border-ink-200/60 bg-white shadow-card">
                      {/* Screen */}
                      <div className="flex flex-1 flex-col items-center justify-between rounded-[1.3rem] border-x border-t border-ink-200/40 bg-white p-2 pt-4">
                        {/* Notch */}
                        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-4 w-14 rounded-full border border-ink-200/30 bg-ink-50" />

                        {/* Status bar */}
                        <div className="flex items-center justify-between px-0.5">
                          <span className="text-[0.35rem] font-medium text-ink-400">
                            9:41
                          </span>
                          <div className="flex items-center gap-0.5">
                            <span className="size-1.5" />
                            <span className="size-1.5" />
                            <span className="size-2" />
                          </div>
                        </div>

                        {/* App content */}
                        <div className="flex flex-col items-center gap-1.5">
                          {/* App header */}
                          <div className="flex items-center gap-1.5">
                            <div className="flex size-5.5 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-white text-[0.4rem] font-bold shadow-soft">
                              S
                            </div>
                            <span className="text-[0.4rem] font-semibold text-ink-800">
                              Smarters
                            </span>
                          </div>

                          {/* Feature card */}
                          <div className="flex w-full flex-col items-center gap-1 rounded-lg border border-ink-100 bg-gradient-to-br from-brand-50 to-white p-1.5">
                            <div className="flex size-4 items-center justify-center rounded-md bg-brand-100 text-brand-600">
                              <Globe2 className="size-2.5" />
                            </div>
                            <span className="text-[0.35rem] font-medium text-ink-700 text-center leading-tight">
                              Websites that
                              <br />
                              work everywhere
                            </span>
                          </div>

                          {/* Service card */}
                          <div className="flex w-full flex-col items-center gap-1 rounded-lg border border-ink-100 bg-gradient-to-br from-accent-50 to-white p-1.5">
                            <div className="flex size-4 items-center justify-center rounded-md bg-accent-100 text-accent-600">
                              <Code2 className="size-2.5" />
                            </div>
                            <span className="text-[0.35rem] font-medium text-ink-700 text-center leading-tight">
                              Custom mobile
                              <br />
                              applications
                            </span>
                          </div>
                        </div>

                        {/* Home indicator */}
                        <div className="h-0.75 w-14 rounded-full bg-ink-300" />
                      </div>

                      {/* Side button */}
                      <div className="absolute right-0 top-5 size-0.75 rounded-r-full bg-ink-200" />
                    </div>
                  </div>
                </div>

                {/* Ambient light */}
                <div className="absolute -right-6 top-1/2 -translate-y-1/2 h-24 w-24 rounded-full bg-gradient-to-br from-brand-300/20 to-accent-300/20 blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
