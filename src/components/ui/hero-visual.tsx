import Image from "next/image";
import { CheckCircle2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function HeroVisual({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto w-full max-w-lg select-none lg:max-w-none",
        className,
      )}
    >
      {/* Background ambient lighting */}
      <div className="absolute -inset-4 -z-10 rounded-full bg-gradient-to-tr from-blue-600/30 via-gold-500/15 to-transparent blur-3xl" />
      <div className="absolute -top-16 -right-10 size-72 rounded-full bg-brand-500/20 blur-3xl" />

      {/* Main Curved Framing Container (Reference Signature Design) */}
      <div className="relative mx-auto aspect-[4/3.8] w-full max-w-[520px] overflow-hidden rounded-[2.5rem] border-2 border-white/20 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-2 shadow-2xl ring-1 ring-gold-400/30">
        {/* Dynamic Curved Gold & Royal Blue Accent Borders */}
        <div className="pointer-events-none absolute -right-24 -top-24 z-20 size-80 rounded-full border-[14px] border-gold-400/30 blur-[1px]" />
        <div className="pointer-events-none absolute -right-16 -top-16 z-20 size-72 rounded-full border-[8px] border-blue-500/40" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 z-20 size-64 rounded-full border-[10px] border-gold-400/20" />

        {/* Visual Scene Inner Frame with Real Professional Photography */}
        <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-navy-950">
          <img
            src="/images/hero-tech-consultant.jpg"
            alt="Professional technology consultant and software engineer at Smarters Solution"
            className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
            loading="eager"
          />

          {/* Subtle Contrast Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />

          {/* Floating High-Trust Metric Badges */}
          <div className="absolute top-5 left-5 z-30 flex items-center gap-2.5 rounded-2xl border border-white/20 bg-navy-900/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md">
            <div className="grid size-8 place-items-center rounded-xl bg-gold-500/20 text-gold-400 ring-1 ring-gold-400/40">
              <Sparkles className="size-4" />
            </div>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-wider text-slate-300">
                Experience
              </p>
              <p className="text-sm font-bold text-white">5+ Years in Tech</p>
            </div>
          </div>

          <div className="absolute bottom-6 right-5 z-30 flex items-center gap-2.5 rounded-2xl border border-white/20 bg-navy-900/90 px-4 py-2.5 shadow-xl backdrop-blur-md">
            <div className="grid size-8 place-items-center rounded-xl bg-blue-500/20 text-blue-400 ring-1 ring-blue-400/40">
              <CheckCircle2 className="size-4" />
            </div>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-wider text-slate-300">
                Solutions
              </p>
              <p className="text-sm font-bold text-white">100% Client Focused</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
