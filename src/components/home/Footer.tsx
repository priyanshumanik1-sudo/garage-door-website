import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { company, navLinks } from "@/data/site";
import { Logo } from "./Logo";
import { useQuote } from "./QuoteDialog";
import { socialLinks } from "./social";

const linkClass = "transition-colors hover:text-ink-foreground hover:underline underline-offset-4";

export function Footer() {
  const { openQuote } = useQuote();
  return (
    <footer id="contact" className="bg-ink text-ink-muted">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[5fr_3fr_4fr]">
        <div>
          <a href="#top" aria-label="Ironcrest Garage Doors, back to top" className="inline-block">
            <Logo />
          </a>
          <p className="mt-6 max-w-sm leading-relaxed">
            Premium garage doors for homes, businesses and one-of-a-kind buildings.
          </p>
          <ul className="mt-8 flex gap-3">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="flex size-11 items-center justify-center rounded-full border border-ink-border text-ink-foreground transition-colors hover:border-primary hover:bg-primary"
                >
                  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                    <path d={item.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-semibold text-ink-foreground">Explore</h2>
          <ul className="mt-5 grid gap-3.5">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => openQuote()}
                className={`${linkClass} cursor-pointer`}
              >
                Request a Quote
              </button>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold text-ink-foreground">Contact us</h2>
          <address className="mt-5 grid gap-4 not-italic [&_svg]:mt-0.5 [&_svg]:size-5 [&_svg]:shrink-0">
            <a href={company.phoneHref} className={`flex gap-3 ${linkClass}`}>
              <Phone aria-hidden="true" />
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className={`flex gap-3 ${linkClass}`}>
              <Mail aria-hidden="true" />
              {company.email}
            </a>
            <p className="flex gap-3">
              <MapPin aria-hidden="true" />
              <span>
                {company.address[0]}
                <br />
                {company.address[1]}
              </span>
            </p>
            <p className="flex gap-3">
              <Clock aria-hidden="true" />
              {company.hours}
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <p className="container-page py-6 text-sm">
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
