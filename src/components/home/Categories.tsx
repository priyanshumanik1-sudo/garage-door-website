import { ArrowRight } from "lucide-react";

import { categories } from "@/data/site";
import { useGallery } from "./GalleryContext";

export function Categories() {
  const { setFilter } = useGallery();
  return (
    <section aria-labelledby="categories-title" className="py-20 md:py-28 lg:py-32">
      <div className="container-page">
        <div className="reveal grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 id="categories-title" className="display-title">
            A door for every kind of building
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground lg:justify-self-end">
            From the family home to the loading dock, start with where your door will live and we
            will help with the rest.
          </p>
        </div>
        <div className="mt-12 grid gap-x-7 gap-y-14 md:mt-16 md:grid-cols-3">
          {categories.map((item) => (
            <article key={item.id} id={item.id} className="group flex flex-col">
              <a
                href="#styles"
                onClick={() => setFilter(item.category)}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[4/5] overflow-hidden bg-muted"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1024}
                  height={1280}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100 group-target:scale-x-100" />
              </a>
              <h3 className="mt-7 font-serif text-3xl leading-tight">{item.title}</h3>
              <p className="mb-6 mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
              <a
                href="#styles"
                onClick={() => setFilter(item.category)}
                aria-label={`Explore more ${item.title}`}
                className="mt-auto inline-flex items-center gap-2 self-start border-b-2 border-primary pb-1 font-semibold text-primary transition-colors hover:text-primary-strong"
              >
                Explore More
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
