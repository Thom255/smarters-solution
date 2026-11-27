import { Award, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function AboutBuildingVisual({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto w-full max-w-lg select-none lg:max-w-none",
        className,
      )}
    >
      {/* Dynamic Gold & Blue Curved Frames */}
      <div className="absolute -bottom-8 -left-8 -z-10 size-48 rounded-3xl bg-gold-400/20 blur-2xl" />
      <div className="absolute -top-8 -right-8 -z-10 size-56 rounded-full bg-blue-600/15 blur-2xl" />

      {/* Main Curved Framing Container */}
      <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-slate-200/90 bg-navy-950 p-2 shadow-card ring-1 ring-gold-400/30">
        {/* Real Architectural Photography */}
        <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-[2.2rem] bg-navy-950">
          <img
            src="/images/architecture/modern-headquarters.jpg"
            alt="Modern commercial architectural building and technology enterprise facilities"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            loading="lazy"
          />

          {/* Gradient Contrast Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />

          {/* Floating Trust Badge */}
          <div className="absolute bottom-5 left-5 z-20 flex items-center gap-3 rounded-2xl border border-white/20 bg-navy-950/90 px-4 py-3 shadow-2xl backdrop-blur-md">
            <span className="grid size-9 place-items-center rounded-xl bg-gold-500/20 text-gold-400 ring-1 ring-gold-400/40">
              <Building2 className="size-5" />
            </span>
            <div>
              <p className="text-[0.625rem] font-semibold uppercase tracking-wider text-slate-300">
                Corporate Operations
              </p>
              <p className="text-xs font-bold text-white">
                Dar es Salaam, Tanzania
              </p>
            </div>
          </div>

          {/* Secondary Inset Photo: Real Meeting Room */}
          <div className="absolute top-4 right-4 z-20 hidden overflow-hidden rounded-2xl border-2 border-white/40 shadow-xl sm:block sm:size-24">
            <img
              src="/images/architecture/office-meeting.jpg"
              alt="Executive meeting room"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
