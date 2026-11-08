import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
};

export function Logo({ className, tone = "light" }: LogoProps) {
  const isDark = tone === "dark";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 text-white shadow-[0_12px_30px_-14px_rgba(79,70,229,0.9)]">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-5"
          fill="currentColor"
        >
          <path d="M12 2.25c.72 4.36 2.87 6.51 7.23 7.23-4.36.72-6.51 2.87-7.23 7.23-.72-4.36-2.87-6.51-7.23-7.23 4.36-.72 6.51-2.87 7.23-7.23Z" />
          <path
            d="M18.4 15.1c.36 2.17 1.43 3.24 3.6 3.6-2.17.36-3.24 1.43-3.6 3.6-.36-2.17-1.43-3.24-3.6-3.6 2.17-.36 3.24-1.43 3.6-3.6Z"
            opacity="0.6"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.0625rem] font-semibold tracking-[-0.01em]",
            isDark ? "text-white" : "text-ink-950",
          )}
        >
          Smarter{" "}
          <span className={isDark ? "text-brand-300" : "text-brand-600"}>
            Solution
          </span>
        </span>
        <span className="mt-1.5 text-[0.625rem] font-medium uppercase tracking-[0.2em] text-ink-400">
          Smarters Company Ltd
        </span>
      </span>
    </span>
  );
}
