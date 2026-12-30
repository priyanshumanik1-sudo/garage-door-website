import { Phone } from "lucide-react";

import ctaImage from "@/assets/doors/cta.webp";
import { Button } from "@/components/ui/button";
import { company } from "@/data/site";
import { useQuote } from "./QuoteDialog";

export function CallToAction() {
  const { openQuote } = useQuote();
  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-ink-deep text-ink-foreground"
    >
      <img
        src={ctaImage}
        alt=""
        width={1920}
        height={1088}
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-right max-md:opacity-50"
      />
      <div className="container-page py-28 md:py-40">
        <h2
          id="cta-title"
          className="reveal max-w-3xl text-balance font-serif text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.04]"
        >
          Ready to Upgrade Your Garage Door?
        </h2>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-muted">
          Share a few details about your home or building, and the style you have in mind.
        </p>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-9">
          <Button variant="brand" size="xl" className="px-11" onClick={() => openQuote()}>
            Request a quote
          </Button>
          <a
            href={company.phoneHref}
            className="flex items-center gap-3 text-lg font-semibold transition-colors hover:text-ink-muted"
          >
            <Phone className="size-5" aria-hidden="true" />
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
