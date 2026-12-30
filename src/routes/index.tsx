import { createFileRoute } from "@tanstack/react-router";

import { CallToAction } from "@/components/home/CallToAction";
import { Categories } from "@/components/home/Categories";
import { Footer } from "@/components/home/Footer";
import { Gallery } from "@/components/home/Gallery";
import { GalleryProvider } from "@/components/home/GalleryContext";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/Hero";
import { QuoteProvider } from "@/components/home/QuoteDialog";
import { Resources } from "@/components/home/Resources";
import { TopBar } from "@/components/home/TopBar";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

const title = "Ironcrest Garage Doors | Residential, Commercial & Custom";
const description =
  "Discover premium garage doors designed for style, durability and everyday convenience. Explore residential, commercial and custom designs.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <GalleryProvider>
      <QuoteProvider>
        <div id="top">
          <TopBar />
          <Header />
          <main>
            <Hero />
            <Categories />
            <WhyChooseUs />
            <Gallery />
            <Resources />
            <CallToAction />
          </main>
          <Footer />
        </div>
      </QuoteProvider>
    </GalleryProvider>
  );
}
