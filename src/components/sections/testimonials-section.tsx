import { Quote, Star } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { testimonials } from "@/config/company";

export function TestimonialsSection() {
  return (
    <Section id="testimonials" className="bg-white py-20 scroll-mt-24 sm:py-28">
      <Container>
        {/* Section Heading */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1 text-xs font-semibold tracking-wider uppercase text-gold-700">
            <span>Testimonials</span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl lg:text-5xl">
            What Our Clients Say
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Trusted by businesses, institutions, and leaders across Tanzania.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <div
              key={item.name}
              className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-slate-50/50 p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:bg-white hover:shadow-card"
            >
              <div>
                {/* Top Quote Icon & 5 Stars */}
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-2xl bg-gold-400/15 text-gold-500">
                    <Quote className="size-5" />
                  </span>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <blockquote className="mt-6 text-base leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="mt-8 flex items-center gap-4 border-t border-slate-200/60 pt-5">
                {/* Real Client Portrait with Gold Border (Reference Signature) */}
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-gold-400 shadow-md bg-navy-950">
                  <img
                    src={item.avatar}
                    alt={`${item.name}, ${item.role}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy-950">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
