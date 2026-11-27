import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
};

export function Logo({ className, tone = "dark" }: LogoProps) {
  const isDark = tone === "dark";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      {/* Golden stylized S icon emblem */}
      <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 via-gold-500 to-amber-600 shadow-[0_4px_16px_rgba(245,158,11,0.35)] ring-1 ring-gold-300/40">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-6 text-navy-950"
          aria-hidden="true"
        >
          {/* Dynamic stylized curved tech 'S' */}
          <path
            d="M23 8.5C21.5 6.5 18.5 5.5 15 5.5C10 5.5 6.5 8.2 6.5 12C6.5 18 24 14.5 24 21C24 25.2 20 27.5 15 27.5C10.5 27.5 7.5 25.5 6 23.5"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="23" cy="8.5" r="1.8" fill="currentColor" />
          <circle cx="6" cy="23.5" r="1.8" fill="currentColor" />
          <path
            d="M12 16H20"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.8"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-bold tracking-tight",
            isDark ? "text-white" : "text-navy-900",
          )}
        >
          Smarters{" "}
          <span className="text-gold-400">
            Solution
          </span>
        </span>
        <span
          className={cn(
            "mt-1 text-[0.625rem] font-medium tracking-wider",
            isDark ? "text-slate-300/80" : "text-slate-500",
          )}
        >
          Innovative Solutions, Smarter Future
        </span>
      </span>
    </span>
  );
}
