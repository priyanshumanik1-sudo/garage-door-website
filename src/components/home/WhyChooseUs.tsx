import { features } from "@/data/site";

export function WhyChooseUs() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-ink py-20 text-ink-foreground md:py-28 lg:py-32"
    >
      <div className="container-page grid gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="reveal lg:sticky lg:top-36 lg:self-start">
          <h2 id="about-title" className="display-title">
            Why choose Ironcrest
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
            A garage door is the largest moving part of a building, and often the first thing people
            see. We treat it as both machinery and architecture.
          </p>
        </div>
        <ul className="grid border-t border-ink-border sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="border-b border-ink-border py-10 sm:px-9 sm:py-12 sm:odd:border-r sm:odd:pl-0"
            >
              <Icon className="size-10" strokeWidth={1.25} aria-hidden="true" />
              <h3 className="mt-7 text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-ink-muted">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
