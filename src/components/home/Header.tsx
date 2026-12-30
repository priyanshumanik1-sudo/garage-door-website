import { Menu, Search } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { company, navLinks } from "@/data/site";
import { scrollToSectionAfterClose } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { useQuote } from "./QuoteDialog";
import { SearchDialog } from "./SearchDialog";

export function Header() {
  const { openQuote } = useQuote();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 -mb-24 h-24 border-b text-ink-foreground transition-[background-color,border-color,box-shadow] duration-300",
        scrolled ? "border-ink bg-ink shadow-lg" : "border-ink-foreground/25 bg-ink/20",
      )}
    >
      <div className="container-page flex h-full items-center justify-between gap-6">
        <a href="#top" aria-label="Ironcrest Garage Doors, back to top">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="relative whitespace-nowrap py-2 text-[0.9375rem] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-ink-foreground after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ink-foreground/60 transition-colors hover:bg-ink-foreground hover:text-ink xl:w-48 xl:justify-between xl:px-5"
          >
            <span className="hidden text-sm xl:inline">Search</span>
            <Search className="size-4.5" aria-hidden="true" />
          </button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex size-11 cursor-pointer items-center justify-center lg:hidden"
              >
                <Menu className="size-7" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent className="flex w-full flex-col border-ink bg-ink px-6 py-7 text-ink-foreground sm:max-w-md [&>button]:right-6 [&>button]:top-10 [&>button_svg]:size-6">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Go to a section of the page</SheetDescription>
              <Logo />
              <nav aria-label="Mobile" className="mt-10 flex flex-col">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      setMenuOpen(false);
                      scrollToSectionAfterClose(link.id);
                    }}
                    className="border-b border-ink-border py-4 font-serif text-3xl transition-colors hover:text-ink-muted"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-5 pt-8">
                <Button
                  variant="brand"
                  size="xl"
                  onClick={() => {
                    setMenuOpen(false);
                    openQuote();
                  }}
                >
                  Request a quote
                </Button>
                <a href={company.phoneHref} className="text-center font-medium">
                  {company.phone}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
