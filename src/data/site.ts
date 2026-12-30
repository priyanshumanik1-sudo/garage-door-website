import type { LucideIcon } from "lucide-react";
import { Hammer, Headset, PencilRuler, ShieldCheck } from "lucide-react";

import catCommercial from "@/assets/doors/cat-commercial.webp";
import catCustom from "@/assets/doors/cat-custom.webp";
import catResidential from "@/assets/doors/cat-residential.webp";
import carriage from "@/assets/doors/g-carriage.webp";
import bronze from "@/assets/doors/g-copper.webp";
import dock from "@/assets/doors/g-dock.webp";
import flush from "@/assets/doors/g-flush.webp";
import fullView from "@/assets/doors/g-fullview.webp";
import midcentury from "@/assets/doors/g-midcentury.webp";
import timber from "@/assets/doors/g-timber.webp";
import hero1 from "@/assets/doors/hero-1.webp";
import hero2 from "@/assets/doors/hero-2.webp";
import hero3 from "@/assets/doors/hero-3.webp";

export const company = {
  name: "Ironcrest Garage Doors",
  phone: "1 (800) 555-0142",
  phoneHref: "tel:+18005550142",
  email: "hello@ironcrest.example",
  address: ["1200 Foundry Avenue", "Columbus, OH 43215"],
  hours: "Monday to Friday, 8am to 6pm",
};

export const navLinks = [
  { label: "Residential", id: "residential" },
  { label: "Commercial", id: "commercial" },
  { label: "Garage Door Styles", id: "styles" },
  { label: "About Us", id: "about" },
  { label: "Resources", id: "resources" },
] as const;

export type DoorCategory = "Residential" | "Commercial" | "Custom";
export type GalleryFilter = "All" | DoorCategory;

export const galleryFilters: GalleryFilter[] = ["All", "Residential", "Commercial", "Custom"];

export const heroSlides = [
  {
    src: hero1,
    alt: "Modern stone and charcoal home at sunset with three walnut plank garage doors",
    caption: "Walnut plank with frosted glass",
  },
  {
    src: hero2,
    alt: "White farmhouse at dusk with three black arched carriage house garage doors",
    caption: "Arched carriage house in black",
  },
  {
    src: hero3,
    alt: "Concrete and glass hillside home with a glowing full-view garage door",
    caption: "Full-view aluminum and glass",
  },
];

export const categories: {
  id: string;
  category: DoorCategory;
  title: string;
  description: string;
  src: string;
  alt: string;
}[] = [
  {
    id: "residential",
    category: "Residential",
    title: "Residential Garage Doors",
    description:
      "Raised panel, carriage house and clean modern designs that belong to the home behind them.",
    src: catResidential,
    alt: "Brick colonial home with two white raised-panel garage doors",
  },
  {
    id: "commercial",
    category: "Commercial",
    title: "Commercial Garage Doors",
    description:
      "Sectional steel, full-view glass and dock doors made for openings that work all day.",
    src: catCommercial,
    alt: "Charcoal metal building with a row of tall sectional doors",
  },
  {
    id: "custom",
    category: "Custom",
    title: "Custom Garage Doors",
    description: "One-of-a-kind doors in timber, metal and glass, drawn around your architecture.",
    src: catCustom,
    alt: "Cedar chevron garage door set in a stone home",
  },
];

export const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ShieldCheck,
    title: "Premium Quality Materials",
    description:
      "Heavy-gauge steel, solid timber and tempered glass, chosen to hold their shape and finish.",
  },
  {
    icon: Hammer,
    title: "Expert Installation",
    description:
      "Every door is measured, balanced and tested on site, so it runs quietly from the first lift.",
  },
  {
    icon: PencilRuler,
    title: "Modern & Stylish Designs",
    description:
      "Panel layouts, windows, colors and hardware you can combine to suit the whole facade.",
  },
  {
    icon: Headset,
    title: "Reliable Customer Support",
    description:
      "Real people to help you choose a door, plan the work and look after it for years to come.",
  },
];

export interface DoorStyle {
  id: string;
  name: string;
  category: DoorCategory;
  description: string;
  src: string;
  alt: string;
}

export const doorStyles: DoorStyle[] = [
  {
    id: "carriage",
    name: "Coastal Carriage House",
    category: "Residential",
    description:
      "Crossbuck panels, divided windows and black strap hinges give an overhead door the look of a traditional swing-out pair.",
    src: carriage,
    alt: "Shingled coastal home with two white carriage house garage doors",
  },
  {
    id: "flush",
    name: "Matte Black Flush",
    category: "Residential",
    description:
      "Smooth, unbroken steel panels in matte black. A quiet, precise door for minimalist homes.",
    src: flush,
    alt: "White stucco home with a wide matte black flush garage door",
  },
  {
    id: "full-view",
    name: "Full-View Glass",
    category: "Commercial",
    description:
      "Slim black aluminum frames and clear glass open restaurants, showrooms and studios to the street.",
    src: fullView,
    alt: "Brick restaurant with three black-framed glass overhead doors",
  },
  {
    id: "dock",
    name: "Insulated Dock Door",
    category: "Commercial",
    description:
      "Insulated sectional doors paired with dock seals, made for busy distribution and cold storage.",
    src: dock,
    alt: "Long row of white loading dock doors at dawn",
  },
  {
    id: "bronze",
    name: "Aged Bronze Panel",
    category: "Custom",
    description:
      "Metal panels in an irregular layout, finished by hand so the surface shifts with the light.",
    src: bronze,
    alt: "Black brick home with an aged bronze panel garage door",
  },
  {
    id: "plank",
    name: "Mid-Century Oak Plank",
    category: "Residential",
    description:
      "Horizontal oak-tone planks with an offset column of square windows, in keeping with a long, low roofline.",
    src: midcentury,
    alt: "Low mid-century home with an oak plank garage door and mountains behind",
  },
  {
    id: "timber",
    name: "Forged Iron & Timber",
    category: "Custom",
    description:
      "Arched heavy timber doors with forged iron studs and handles, built for stone and log homes.",
    src: timber,
    alt: "Stone mountain lodge with two arched timber garage doors in snow",
  },
];

export const resources = [
  {
    id: "measure",
    question: "How do I measure for a new garage door?",
    answer:
      "Measure the width of the opening at its widest point and the height at its tallest, then note the space above and beside it. These figures are enough for an estimate. Final measurements should always be taken on site before a door is made.",
  },
  {
    id: "material",
    question: "Steel, wood or glass: which should I choose?",
    answer:
      "Steel needs the least care and suits most homes. Wood has unmatched warmth but needs regular refinishing. Aluminum and glass bring in daylight and suit modern buildings. Climate, sun exposure and how much upkeep you want should guide the choice.",
  },
  {
    id: "insulation",
    question: "Is an insulated door worth it?",
    answer:
      "It is most useful when the garage is attached, heated, or below a living space. Insulated doors are also stiffer and usually quieter to operate. When comparing doors, look at the R-value: higher means better resistance to heat loss.",
  },
  {
    id: "care",
    question: "How should I look after my garage door?",
    answer:
      "Wash the panels gently, keep the tracks clear, and lubricate hinges and rollers with a garage door lubricant. Check the auto-reverse safety function monthly. Leave springs and cables to a trained technician, because they are under high tension.",
  },
];
