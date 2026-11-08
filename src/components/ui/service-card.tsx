import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown, ArrowRight } from "lucide-react";

import type { Service } from "@/config/services";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
  variant?: "card" | "simple" | "overview";
  href?: string;
};

export function ServiceCard({
  service,
  variant = "card",
  href,
}: ServiceCardProps) {
  const Icon = service.icon;

  if (variant === "simple") {
    return (
      <Link
        href={href ?? `/${service.slug}`}
        className={cn(
          "group flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 transition-all duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
        )}
      >
        <span
          className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600 focus-visible:inset-0"
          aria-hidden="true"
        >
          <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
        </span>

        <div className="flex flex-1 flex-col gap-1">
          <h3 className="text-base">{service.title}</h3>
          <p className="text-sm leading-relaxed text-ink-500">{service.summary}</p>
        </div>

        <span className="flex shrink-0 items-center self-end text-sm font-medium text-brand-600">
          View details
          <ArrowRight className="size-3.5 ml-auto transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </Link>
    );
  }

  if (variant === "overview") {
    return (
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white p-6 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-brand-100/0 blur-2xl transition-colors duration-500 group-hover:bg-brand-100/80"
        />

        <span className="relative grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
          <Icon className="size-5.5" strokeWidth={1.9} aria-hidden="true" />
        </span>

        <h3 className="relative mt-5 text-lg tracking-[-0.01em]">
          {service.title}
        </h3>

        <p className="relative mt-2.5 text-sm leading-relaxed text-ink-500">
          {service.summary}
        </p>

        <details className="group/details relative mt-auto border-t border-dashed border-ink-100 pt-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg text-sm font-medium text-ink-900 transition-colors hover:text-brand-600">
            Learn more
            <ChevronDown className="size-4 text-ink-400 transition-transform duration-300 group-open/details:rotate-180" />
          </summary>

          <ul className="mt-3 space-y-2">
            {service.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex gap-2 text-sm leading-relaxed text-ink-500"
              >
                <Check
                  className="mt-0.5 size-3.5 shrink-0 text-brand-500"
                  aria-hidden="true"
                />
                {capability}
              </li>
            ))}
          </ul>

          <Link
            href={href ?? `/${service.slug}`}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
          >
            View this service
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </details>
      </article>
    );
  }

  // Enhanced card variant with decorative background and hover glow
  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white p-6 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
      style={{
        backgroundImage: "linear-gradient(135deg, transparent 0%, transparent 60%, rgba(99, 102, 241, 0.03) 100%)",
      }}
    >
      {/* Decorative background glow - expands on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full bg-brand-100/0 blur-2xl transition-all duration-500 group-hover:bg-brand-100/70 group-hover:size-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 size-20 rounded-full bg-accent-100/0 blur-lg transition-all duration-500 group-hover:bg-accent-100/60 group-hover:size-24"
      />

      {/* Icon with enhanced hover effect */}
      <span className="relative grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-500 group-hover:shadow-glow">
        <Icon className="size-5.5" strokeWidth={1.9} aria-hidden="true" />
      </span>

      <h3 className="relative mt-5 text-lg tracking-[-0.01em] font-semibold text-ink-900 group-hover:text-brand-700 transition-colors duration-300">
        {service.title}
      </h3>

      <p className="relative mt-2.5 text-sm leading-relaxed text-ink-500">
        {service.summary}
      </p>

      {/* Capabilities preview with expandable details */}
      <div className="relative mt-5 flex items-center gap-2 text-xs font-medium text-ink-400 group-hover:text-ink-500 transition-colors duration-300">
        <span className="flex gap-1">
          {service.capabilities.slice(0, 2).map((capability) => (
            <span key={capability} className="rounded-full bg-ink-50 px-2 py-0.5 text-ink-500">
              {capability}
            </span>
          ))}
        </span>
        {(service.capabilities.length > 2) && (
          <span className="text-ink-400">+{service.capabilities.length - 2} more</span>
        )}
      </div>

      <details className="group/details relative mt-auto border-t border-dashed border-ink-100 pt-4 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg text-sm font-medium text-ink-700 transition-colors duration-300 hover:text-brand-600">
          Learn more
          <ChevronDown className="size-4 text-ink-400 transition-transform duration-300 group-open/details:rotate-180" />
        </summary>

        <ul className="mt-3 space-y-2">
          {service.capabilities.map((capability) => (
            <li
              key={capability}
              className="flex gap-2 text-sm leading-relaxed text-ink-500"
            >
              <Check
                className="mt-0.5 size-3.5 shrink-0 text-brand-500"
                aria-hidden="true"
              />
              {capability}
            </li>
          ))}
        </ul>

        <Link
          href={href ?? `/${service.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
        >
          Discuss this service
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </details>
    </article>
  );
}
