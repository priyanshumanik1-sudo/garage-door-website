import { Expand } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { doorStyles, galleryFilters } from "@/data/site";
import { cn } from "@/lib/utils";
import { useGallery } from "./GalleryContext";
import { useQuote } from "./QuoteDialog";

// Column spans that always fill whole rows for the number of doors shown.
function spanFor(index: number, total: number) {
  if (total === 3) return "lg:col-span-4";
  if (total === 2) return index === 0 ? "lg:col-span-7" : "lg:col-span-5";
  return (
    ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"][index] ??
    (index === 5 ? "lg:col-span-5" : "lg:col-span-7")
  );
}

export function Gallery() {
  const { filter, setFilter, selected, setSelected } = useGallery();
  const { openQuote } = useQuote();
  const doors = doorStyles.filter((door) => filter === "All" || door.category === filter);

  return (
    <section id="styles" aria-labelledby="styles-title" className="py-20 md:py-28 lg:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="styles-title" className="display-title">
            Garage door styles
          </h2>
          <div
            role="group"
            aria-label="Filter door styles"
            className="flex flex-wrap gap-x-7 border-b border-border"
          >
            {galleryFilters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  "-mb-px h-12 cursor-pointer border-b-2 text-[0.9375rem] font-semibold transition-colors",
                  filter === item
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-5">
          {doors.map((door, i) => (
            <button
              key={door.id}
              type="button"
              onClick={() => setSelected(door)}
              aria-label={`View ${door.name}`}
              className={cn(
                "group relative h-72 cursor-pointer overflow-hidden bg-muted text-left focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-primary lg:h-[26rem]",
                doors.length % 2 === 1 && i === 0 && "sm:max-lg:col-span-2",
                spanFor(i, doors.length),
              )}
            >
              <img
                src={door.src}
                alt={door.alt}
                width={1536}
                height={1024}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-ink/85 px-5 py-4 text-ink-foreground transition-colors duration-300 group-hover:bg-primary">
                <span className="font-serif text-xl leading-tight">{door.name}</span>
                <Expand className="size-4 shrink-0" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[92svh] max-w-5xl gap-0 overflow-y-auto p-0 [&>button]:flex [&>button]:size-10 [&>button]:items-center [&>button]:justify-center [&>button]:bg-ink [&>button]:text-ink-foreground [&>button]:opacity-100">
          {selected && (
            <>
              <img
                src={selected.src}
                alt={selected.alt}
                className="aspect-[3/2] max-h-[60svh] w-full object-cover"
              />
              <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:gap-12 md:p-9">
                <div>
                  <DialogTitle className="font-serif text-3xl font-normal leading-tight">
                    {selected.name}
                  </DialogTitle>
                  <DialogDescription className="mt-2 max-w-xl text-base leading-relaxed">
                    {selected.description}
                  </DialogDescription>
                </div>
                <Button
                  variant="brand"
                  size="xl"
                  onClick={() => {
                    setSelected(null);
                    openQuote(selected);
                  }}
                >
                  Request a quote
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
