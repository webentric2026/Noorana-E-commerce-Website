import type { Metadata } from "next";
import { StoryHero } from "@/components/our-story/StoryHero";
import { OurBeginning } from "@/components/our-story/OurBeginning";
import { PeopleBehind } from "@/components/our-story/PeopleBehind";
import { StoryShoppingSection } from "@/components/our-story/StoryShoppingSection";
import { StoryFinalCTA } from "@/components/our-story/StoryFinalCTA";

const TITLE = "Our Story | House of Nooranaa – Fine Jewellery";
const DESCRIPTION =
  "Discover the story behind House of Nooranaa, an Indian jewellery brand celebrating individuality and personal style. Explore elegant rings, necklaces, pendants, earrings and bracelets.";
const CANONICAL = "https://www.nooranaa.com/our-story";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "website",
    siteName: "House of Nooranaa",
  },
};

export default function OurStoryPage() {
  return (
    <>
      <StoryHero />
      <OurBeginning />
      <PeopleBehind />
      <StoryShoppingSection />
      <StoryFinalCTA />
    </>
  );
}
