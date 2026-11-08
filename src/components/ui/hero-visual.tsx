import { Bell, Search, Wifi } from "lucide-react";

import { cn } from "@/lib/utils";

const chartBars = [38, 62, 48, 76, 54, 88, 66];

/**
 * Decorative product mockup: a dashboard, a mobile screen and an analytics
 * chip. Purely presentational, so it is hidden from assistive technology.
 */
export function HeroVisual({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto w-full max-w-md select-none sm:max-w-lg lg:max-w-none",
        className,
      )}
    >
      <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-linear-to-tr from-brand-200/50 via-white to-accent-200/60 blur-2xl" />

      {/* Dashboard / website preview */}
      <div className="relative rounded-[1.75rem] border border-white/70 bg-white/80 p-2.5 shadow-card backdrop-blur">
        <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white">
          <div className="flex items-center gap-1.5 border-b border-ink-100 bg-ink-50/80 px-3.5 py-2.5">
            <span className="size-2 rounded-full bg-rose-300" />
            <span className="size-2 rounded-full bg-amber-300" />
            <span className="size-2 rounded-full bg-emerald-300" />
            <span className="ml-2 flex h-5 flex-1 items-center gap-1.5 rounded-full border border-ink-100 bg-white px-2">
              <Search className="size-2.5 text-ink-300" />
              <span className="h-1 w-16 rounded-full bg-ink-200" />
            </span>
          </div>

          <div className="flex">
            <div className="hidden w-24 shrink-0 flex-col gap-2.5 border-r border-ink-100 bg-ink-50/50 p-3 sm:flex">
              <div className="flex items-center gap-1.5">
                <span className="size-3 rounded-md bg-linear-to-br from-brand-500 to-accent-500" />
                <span className="h-1.5 w-10 rounded-full bg-ink-300" />
              </div>
              {[70, 92, 58, 84, 50].map((width, index) => (
                <span
                  key={width}
                  className={cn(
                    "h-1.5 rounded-full",
                    index === 0 ? "bg-brand-400" : "bg-ink-200",
                  )}
                  style={{ width: `${width}%` }}
                />
              ))}
            </div>

            <div className="flex-1 space-y-3 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-1.5">
                  <div className="h-2 w-24 rounded-full bg-ink-800/80" />
                  <div className="h-1.5 w-16 rounded-full bg-ink-200" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="grid size-6 place-items-center rounded-full border border-ink-100 text-ink-300">
                    <Bell className="size-3" />
                  </span>
                  <span className="h-6 w-12 rounded-full bg-brand-500/10" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((tile) => (
                  <div
                    key={tile}
                    className="rounded-xl border border-ink-100 bg-ink-50/60 p-2"
                  >
                    <div className="h-1 w-6 rounded-full bg-ink-300" />
                    <div
                      className={cn(
                        "mt-2 h-2 rounded-full",
                        tile === 0 ? "w-10 bg-brand-500/70" : "w-8 bg-ink-800/60",
                      )}
                    />
                    <div className="mt-1.5 h-1 w-5 rounded-full bg-ink-200" />
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-ink-100 p-3">
                <div className="flex h-20 items-end gap-1.5">
                  {chartBars.map((height, index) => (
                    <span
                      key={index}
                      className={cn(
                        "w-full rounded-t-md bg-linear-to-t",
                        index === 5
                          ? "from-brand-600 to-accent-400"
                          : "from-brand-200 to-brand-100",
                      )}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile app preview */}
      <div className="absolute -bottom-8 -left-4 w-32 animate-float rounded-[1.4rem] border border-white/70 bg-white p-1.5 shadow-card [animation-delay:1.2s] sm:-left-8 sm:w-40">
        <div className="overflow-hidden rounded-[1.1rem] bg-ink-950 p-3">
          <div className="flex items-center justify-between text-[0.5rem] text-white/50">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <Wifi className="size-2" />
              <span className="h-1.5 w-3 rounded-sm bg-white/60" />
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="size-6 rounded-full bg-linear-to-br from-brand-400 to-accent-400" />
            <span className="flex-1 space-y-1">
              <span className="block h-1.5 w-14 rounded-full bg-white/70" />
              <span className="block h-1 w-9 rounded-full bg-white/30" />
            </span>
          </div>

          <div className="mt-3 space-y-1.5">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className="flex items-center gap-2 rounded-lg bg-white/5 p-1.5"
              >
                <span className="size-4 rounded-md bg-white/15" />
                <span className="flex-1 space-y-1">
                  <span className="block h-1 w-12 rounded-full bg-white/40" />
                  <span className="block h-1 w-8 rounded-full bg-white/15" />
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 h-4 rounded-full bg-linear-to-r from-brand-500 to-accent-500" />
        </div>
      </div>

      {/* Analytics chip */}
      <div className="absolute -right-3 -top-6 w-36 animate-float rounded-2xl border border-white/70 bg-white/95 p-3 shadow-card backdrop-blur sm:-right-6 [animation-delay:0.6s]">
        <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-ink-400">
          Live interface
        </p>
        <div className="mt-2 flex items-end justify-between">
          <div className="flex items-end gap-1">
            {[8, 12, 10, 16, 14, 20].map((height, index) => (
              <span
                key={index}
                className="w-1 rounded-full bg-brand-500/60"
                style={{ height: `${height * 0.25}rem` }}
              />
            ))}
          </div>
          <svg
            viewBox="0 0 40 24"
            className="size-9 text-accent-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 18l8-6 7 4 9-10 10 5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
