import { MessageSquareText, Phone } from "lucide-react";

import { company } from "@/data/site";
import { useQuote } from "./QuoteDialog";

export function TopBar() {
  const { openQuote } = useQuote();
  return (
    <div className="bg-ink-deep text-ink-foreground">
      <div className="flex h-12 items-stretch justify-between pl-[clamp(1.25rem,4vw,4rem)] text-[0.8125rem] font-medium sm:justify-end sm:gap-9">
        <a
          href={company.phoneHref}
          className="flex items-center gap-2.5 transition-colors hover:text-ink-muted"
        >
          <Phone className="size-4" aria-hidden="true" />
          {company.phone}
        </a>
        <button
          type="button"
          onClick={() => openQuote()}
          className="hidden cursor-pointer items-center gap-2.5 transition-colors hover:text-ink-muted sm:flex"
        >
          <MessageSquareText className="size-4" aria-hidden="true" />
          Request a Quote
        </button>
        <a
          href="#contact"
          className="flex items-center bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-primary-strong sm:px-9"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
