import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { heroSlides } from "@/data/site";
import { cn } from "@/lib/utils";
import { useQuote } from "./QuoteDialog";

const SLIDE_MS = 7000;
const arrowClass =
  "absolute top-1/2 z-10 hidden size-14 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-ink/55 transition-colors hover:bg-primary md:flex";

export function Hero() {
  const { openQuote } = useQuote();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setReady(true);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % heroSlides.length),
      SLIDE_MS,
    );
    return () => window.clearInterval(timer);
  }, [playing]);

  const show = (next: number) => {
    setPlaying(false);
    setIndex((next + heroSlides.length) % heroSlides.length);
  };

  return (
    <section
      aria-label="Featured homes"
      className="relative isolate flex h-[calc(100svh-3rem)] max-h-[62rem] min-h-[40rem] flex-col overflow-hidden bg-ink text-ink-foreground"
    >
      {heroSlides.map((slide, i) =>
        i === 0 || ready ? (
          <div
            key={slide.src}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 -z-10 transition-opacity duration-1000",
              i === index ? "opacity-100" : "opacity-0",
            )}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={2048}
              height={1152}
              fetchPriority={i === 0 ? "high" : "low"}
              className={cn(
                "h-full w-full object-cover object-[68%_50%] md:object-center",
                i === index && "hero-drift",
              )}
            />
          </div>
        ) : null,
      )}
      <div className="absolute inset-0 -z-10 bg-ink-deep/45" aria-hidden="true" />

      <div className="container-page flex flex-1 flex-col items-center justify-center pb-10 pt-28 text-center">
        <h1 className="hero-rise font-serif text-[clamp(2.75rem,7.2vw,6.75rem)] leading-[1.02]">
          Elevate Your Home.
          <br />
          Secure Your World.
        </h1>
        <p className="hero-rise mt-7 max-w-md lg:max-w-xl text-pretty text-lg leading-relaxed [animation-delay:120ms] md:text-xl">
          Discover premium garage doors designed for style, durability and everyday convenience.
        </p>
        <div className="hero-rise mt-10 flex w-full flex-col justify-center gap-4 [animation-delay:240ms] sm:w-auto sm:flex-row">
          <Button asChild variant="brand" size="xl">
            <a href="#styles">Explore garage doors</a>
          </Button>
          <Button variant="glass" size="xl" onClick={() => openQuote()}>
            Get a free quote
          </Button>
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous photo"
        onClick={() => show(index - 1)}
        className={cn(arrowClass, "left-[clamp(1.25rem,3vw,3.5rem)]")}
      >
        <ChevronLeft className="size-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Next photo"
        onClick={() => show(index + 1)}
        className={cn(arrowClass, "right-[clamp(1.25rem,3vw,3.5rem)]")}
      >
        <ChevronRight className="size-6" aria-hidden="true" />
      </button>

      <div className="container-page flex items-center justify-between gap-6 pb-7">
        <p className="text-sm font-medium" aria-live={playing ? "off" : "polite"}>
          {heroSlides[index]?.caption}
        </p>
        <div className="flex items-center">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              onClick={() => show(i)}
              className="group flex h-11 cursor-pointer items-center px-1"
            >
              <span
                className={cn(
                  "h-1 transition-all duration-500",
                  i === index
                    ? "w-10 bg-ink-foreground md:w-14"
                    : "w-5 bg-ink-foreground/50 group-hover:bg-ink-foreground md:w-7",
                )}
              />
            </button>
          ))}
          <button
            type="button"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((current) => !current)}
            className="ml-2 flex size-11 cursor-pointer items-center justify-center transition-colors hover:text-ink-muted"
          >
            {playing ? (
              <Pause className="size-5" aria-hidden="true" />
            ) : (
              <Play className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
