import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import type { Service } from "@/config/services";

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
  const targetHref = href ?? "#contact";

  if (variant === "simple") {
    return (
      <Link
        href={targetHref}
        className="group flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400 hover:shadow-card"
      >
        <span
          className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-brand-600 ring-1 ring-blue-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white"
          aria-hidden="true"
        >
          <Icon className="size-6" strokeWidth={1.9} aria-hidden="true" />
        </span>

        <div className="flex flex-1 flex-col gap-1">
          <h3 className="text-base font-bold text-navy-900 group-hover:text-brand-600 transition-colors">
            {service.title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-500">{service.summary}</p>
        </div>

        <span className="flex shrink-0 items-center self-end text-sm font-semibold text-brand-600">
          <ArrowRight className="size-4 ml-auto transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    );
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-card hover:ring-1 hover:ring-brand-500/20">
      {/* Real Photography Header Banner */}
      {service.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-950">
          <img
            src={service.image}
            alt={`${service.title} in practice`}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/20 to-transparent" />

          {/* Floating Category Badge */}
          <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-navy-950/80 px-2.5 py-1 text-[0.6875rem] font-semibold text-white backdrop-blur-md">
            {service.shortTitle}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Header Row with Icon and Action Arrow */}
        <div className="flex items-center justify-between">
          <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100/60 text-brand-600 ring-1 ring-blue-200/60 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600 group-hover:shadow-glow">
            <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
          </span>

          <Link
            href={targetHref}
            aria-label={`Inquire about ${service.title}`}
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-slate-50/80 text-slate-400 transition-all duration-300 group-hover:border-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950 group-hover:shadow-gold"
          >
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Title */}
        <h3 className="relative mt-5 text-xl font-bold tracking-tight text-navy-900 transition-colors duration-200 group-hover:text-brand-600">
          {service.title}
        </h3>

        {/* Short Description */}
        <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {service.summary}
        </p>

        {/* Capabilities List */}
        <div className="mt-6 border-t border-slate-100 pt-4">
          <ul className="space-y-1.5">
            {service.capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-center gap-2 text-xs font-medium text-slate-500"
              >
                <Check className="size-3.5 shrink-0 text-emerald-500" />
                <span>{capability}</span>
              </li>
            ))}
          </ul>

          <Link
            href={targetHref}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700"
          >
            <span>Learn More</span>
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
