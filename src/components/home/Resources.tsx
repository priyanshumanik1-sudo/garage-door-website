import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { resources } from "@/data/site";

export function Resources() {
  return (
    <section
      id="resources"
      aria-labelledby="resources-title"
      className="bg-secondary py-20 md:py-28"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <h2 id="resources-title" className="display-title reveal">
          Good to know before you choose
        </h2>
        <Accordion type="single" collapsible className="border-t border-input">
          {resources.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="border-input">
              <AccordionTrigger className="gap-6 py-6 text-left text-lg font-semibold hover:text-primary hover:no-underline [&>svg]:size-5">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-2xl pb-7 text-base leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
