import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-50/70 via-white to-white" />
        <div className="absolute inset-x-0 top-0 h-96 bg-grid mask-fade-bottom opacity-70" />
      </div>

      <Container className="relative flex min-h-[62vh] flex-col items-center justify-center py-24 text-center">
        <p className="text-gradient font-display text-7xl font-semibold tracking-[-0.04em] sm:text-8xl">
          404
        </p>
        <h1 className="mt-5 text-3xl tracking-[-0.02em] sm:text-4xl">
          This page is not available
        </h1>
        <p className="mt-4 max-w-md text-ink-500">
          The link may be outdated or the page may have moved. Let&apos;s get you
          back to something useful.
        </p>
        <Button href="/" className="mt-8">
          <ArrowLeft className="size-4" />
          Back to home
        </Button>
      </Container>
    </div>
  );
}
